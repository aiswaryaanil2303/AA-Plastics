"""Export the current A.A. Plastics Django frontend to a static cPanel folder & zip."""
import os
import re
import shutil
import zipfile
from pathlib import Path

import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'aaplastics_site.settings')
django.setup()

from django.conf import settings  # noqa: E402
from django.test import Client  # noqa: E402
from core.models import Product, SiteSettings  # noqa: E402

BASE_DIR = Path(settings.BASE_DIR)
OUT_DIR = BASE_DIR / 'cpanel_public_html'
ZIP_PATH = BASE_DIR / 'cpanel_public_html.zip'


SKIP_DIRS = {'aistudio'}
SKIP_FILES = {'plastic_factory_premium.mp4'}


def copy_tree_merge(src: Path, dst: Path) -> None:
    if not src.exists():
        return
    for root, dirs, files in os.walk(src):
        dirs[:] = [d for d in dirs if d not in SKIP_DIRS]
        rel = Path(root).relative_to(src)
        target_dir = dst / rel
        target_dir.mkdir(parents=True, exist_ok=True)
        for fname in files:
            if fname in SKIP_FILES:
                continue
            shutil.copy2(Path(root) / fname, target_dir / fname)


def rewrite_html(html: str, prefix: str, product_ids: set[str]) -> str:
    # Remove CSRF token hidden inputs
    html = re.sub(r'<input[^>]*name=["\']csrfmiddlewaretoken["\'][^>]*>\s*', '', html)

    # Remove Admin Login footer link + separator dot
    html = re.sub(
        r'\s*<a\s+href=["\']/dashboard/["\'][^>]*>Admin Login</a>\s*<span>·</span>',
        '',
        html,
    )
    html = re.sub(
        r'\s*<a\s+href=["\']/dashboard/["\'][^>]*>Admin Login</a>',
        '',
        html,
    )

    # Add root prefix attribute on <body> for JS cross-page navigation
    html = re.sub(
        r'<body\b',
        f'<body data-root-prefix="{prefix}"',
        html,
        count=1,
    )

    # Rewrite asset URLs (/static/... and /media/...)
    html = re.sub(r'(href|src)=["\']/static/', rf'\1="{prefix}static/', html)
    html = re.sub(r'(href|src)=["\']/media/', rf'\1="{prefix}media/', html)

    # Rewrite product detail links (/products/<id>/)
    def _replace_product(match: re.Match) -> str:
        attr, pid = match.group(1), match.group(2)
        if pid in product_ids:
            return f'{attr}="{prefix}products/{pid}.html"'
        return match.group(0)

    html = re.sub(r'(href)=["\']/products/([^/"\'?#]+)/["\']', _replace_product, html)

    # Rewrite top-level page links
    html = re.sub(r'(href)=["\']/(#[^"\']*)?["\']', lambda m: f'{m.group(1)}="{prefix}index.html{m.group(2) or ""}"', html)
    html = re.sub(r'(href)=["\']/about/(#[^"\']*)?["\']', lambda m: f'{m.group(1)}="{prefix}about.html{m.group(2) or ""}"', html)
    html = re.sub(r'(href)=["\']/services/(#[^"\']*)?["\']', lambda m: f'{m.group(1)}="{prefix}services.html{m.group(2) or ""}"', html)
    html = re.sub(r'(href)=["\']/gallery/(#[^"\']*)?["\']', lambda m: f'{m.group(1)}="{prefix}gallery.html{m.group(2) or ""}"', html)
    html = re.sub(
        r'(href)=["\']/products/(\?[^"\']*)?(#[^"\']*)?["\']',
        lambda m: f'{m.group(1)}="{prefix}products.html{m.group(2) or ""}{m.group(3) or ""}"',
        html,
    )

    return html


def patch_static_js(js_path: Path, whatsapp_number: str) -> None:
    text = js_path.read_text(encoding='utf-8')

    # Service button redirect -> relative index.html
    text = text.replace(
        "window.location.href = '/?topic=' + encodeURIComponent(topic) + '#contact';",
        "const rp = document.body.getAttribute('data-root-prefix') || '';\n      window.location.href = rp + 'index.html?topic=' + encodeURIComponent(topic) + '#contact';",
    )

    # Quote form submission -> open WhatsApp pre-filled message (no backend needed on cPanel)
    old_submit_block = """      const csrfInput = quoteForm.querySelector('input[name="csrfmiddlewaretoken"]');
      const csrfToken = csrfInput ? csrfInput.value : '';

      try {
        const res = await fetch('/api/quote/', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'X-CSRFToken': csrfToken,
          },
          body: JSON.stringify({
            name,
            phone,
            email,
            company_volume: companyVolume,
          }),
        });
        const data = await res.json();
        if (!res.ok || !data.ok) {
          showFormError(data.error || 'Could not submit inquiry. Please try again.');
        } else {
          quoteForm.reset();
          if (contactSuccess) contactSuccess.classList.remove('hidden');
        }
      } catch (_err) {
        showFormError('Network error submitting your request. Please try again.');
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }"""

    new_submit_block = f"""      const lines = [
        'Hello A.A. Plastics, I would like a bulk bottle quote:',
        'Name: ' + name,
        'Phone: ' + phone,
      ];
      if (email) lines.push('Email: ' + email);
      if (companyVolume) lines.push('Requirements: ' + companyVolume);
      const waUrl = 'https://wa.me/{whatsapp_number}?text=' + encodeURIComponent(lines.join('\\n'));
      window.open(waUrl, '_blank', 'noopener');
      quoteForm.reset();
      if (contactSuccess) contactSuccess.classList.remove('hidden');
      if (submitBtn) submitBtn.disabled = false;"""

    if old_submit_block not in text:
        raise RuntimeError('Expected quote form block not found in static/js/main.js')

    text = text.replace(old_submit_block, new_submit_block)
    js_path.write_text(text, encoding='utf-8')


def main() -> None:
    if OUT_DIR.exists():
        shutil.rmtree(OUT_DIR)
    OUT_DIR.mkdir(parents=True, exist_ok=True)

    # Copy all static assets and uploaded media
    static_out = OUT_DIR / 'static'
    for static_dir in settings.STATICFILES_DIRS:
        copy_tree_merge(Path(static_dir), static_out)
    copy_tree_merge(Path(settings.MEDIA_ROOT), OUT_DIR / 'media')

    site = SiteSettings.load()
    wa_digits = re.sub(r'\D', '', site.whatsapp_number or '') or '918111863109'
    patch_static_js(static_out / 'js' / 'main.js', wa_digits)

    client = Client(HTTP_HOST='localhost')
    active_products = list(Product.objects.filter(is_active=True).order_by('display_order', 'name'))
    product_ids = {p.url_id for p in active_products}

    pages = [
        ('/', OUT_DIR / 'index.html', ''),
        ('/about/', OUT_DIR / 'about.html', ''),
        ('/services/', OUT_DIR / 'services.html', ''),
        ('/products/', OUT_DIR / 'products.html', ''),
        ('/gallery/', OUT_DIR / 'gallery.html', ''),
    ]
    for p in active_products:
        pages.append((f'/products/{p.url_id}/', OUT_DIR / 'products' / f'{p.url_id}.html', '../'))

    for url_path, out_file, prefix in pages:
        resp = client.get(url_path)
        if resp.status_code != 200:
            raise RuntimeError(f'GET {url_path} returned {resp.status_code}')
        out_file.parent.mkdir(parents=True, exist_ok=True)
        rendered = rewrite_html(resp.content.decode('utf-8'), prefix, product_ids)
        out_file.write_text(rendered, encoding='utf-8')

    if ZIP_PATH.exists():
        ZIP_PATH.unlink()
    with zipfile.ZipFile(ZIP_PATH, 'w', compression=zipfile.ZIP_DEFLATED) as zf:
        for file_path in sorted(OUT_DIR.rglob('*')):
            if file_path.is_file():
                zf.write(file_path, file_path.relative_to(OUT_DIR))

    total_files = sum(1 for p in OUT_DIR.rglob('*') if p.is_file())
    zip_mb = ZIP_PATH.stat().st_size / (1024 * 1024)
    print(f'Exported {len(pages)} HTML pages and {total_files} total files to {OUT_DIR}')
    print(f'Created zip package: {ZIP_PATH} ({zip_mb:.2f} MB)')


if __name__ == '__main__':
    main()
