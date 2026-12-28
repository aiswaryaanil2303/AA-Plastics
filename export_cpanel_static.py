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
ZIP_PATH = BASE_DIR / 'AA-Plastics.zip'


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

    # Rewrite asset URLs (/static/... and /media/...) including poster and data-img
    html = re.sub(r'(href|src|poster|data-img)=["\']/static/', rf'\1="{prefix}static/', html)
    html = re.sub(r'(href|src|poster|data-img)=["\']/media/', rf'\1="{prefix}media/', html)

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


def copy_referenced_media(media_root: Path, media_out: Path, rendered_texts: list[str]) -> int:
    if not media_root.exists():
        return 0
    combined = '\n'.join(rendered_texts)
    found_rel = set(re.findall(r'media/([A-Za-z0-9_./-]+)', combined))
    copied = 0
    for rel_str in sorted(found_rel):
        clean_rel = rel_str.split('?')[0].split('#')[0]
        src_file = media_root / clean_rel
        if src_file.is_file():
            dst_file = media_out / clean_rel
            dst_file.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(src_file, dst_file)
            copied += 1
    return copied


def write_cpanel_support_files(out_dir: Path, brand_name: str) -> None:
    htaccess = """DirectoryIndex index.html
Options -Indexes

<IfModule mod_mime.c>
  AddType video/mp4 .mp4
  AddType image/webp .webp
  AddType image/x-icon .ico
</IfModule>

<IfModule mod_rewrite.c>
  RewriteEngine On
  # Resolve extensionless paths (e.g. /about -> about.html) when a matching .html file exists
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteCond %{REQUEST_FILENAME}.html -f
  RewriteRule ^(.+?)/?$ $1.html [L]
</IfModule>

ErrorDocument 404 /404.html

<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/plain text/css application/javascript application/json image/svg+xml
</IfModule>

<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType image/jpeg "access plus 30 days"
  ExpiresByType image/png "access plus 30 days"
  ExpiresByType image/webp "access plus 30 days"
  ExpiresByType image/x-icon "access plus 30 days"
  ExpiresByType video/mp4 "access plus 30 days"
  ExpiresByType text/css "access plus 7 days"
  ExpiresByType application/javascript "access plus 7 days"
</IfModule>
"""
    (out_dir / '.htaccess').write_text(htaccess, encoding='utf-8')

    robots = "User-agent: *\nAllow: /\n"
    (out_dir / 'robots.txt').write_text(robots, encoding='utf-8')

    not_found_html = f"""<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <link rel="icon" type="image/png" href="static/assets/aa-plastics-favicon.png" />
    <title>Page Not Found — {brand_name}</title>
    <link href="https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=IBM+Plex+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
    <script src="https://cdn.tailwindcss.com"></script>
  </head>
  <body class="min-h-screen bg-[#F2F1EF] text-[#232222] font-sans flex items-center justify-center p-6">
    <div class="max-w-lg w-full bg-white border border-[#DCD9D4] rounded-2xl p-8 sm:p-10 text-center shadow-sm flex flex-col items-center gap-5">
      <img src="static/assets/aa-plastics-logo.png" alt="{brand_name}" class="h-14 w-auto object-contain" />
      <span class="font-mono text-xs uppercase tracking-widest text-[#9C2327]">Error 404</span>
      <h1 class="font-serif text-3xl sm:text-4xl text-[#232222]">Page Not Found</h1>
      <p class="text-sm text-[#5C5957] leading-relaxed">
        The page you requested could not be found. Browse our home page or inspect our full PET &amp; HDPE bottle catalog.
      </p>
      <div class="flex flex-wrap items-center justify-center gap-3 pt-2">
        <a href="index.html" class="px-6 py-3 rounded-full bg-[#9C2327] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#7A1A1D] transition-colors">
          Back to Home
        </a>
        <a href="products.html" class="px-6 py-3 rounded-full border border-[#DCD9D4] text-[#232222] text-xs font-semibold uppercase tracking-wider hover:border-[#232222] transition-colors">
          View Products
        </a>
      </div>
    </div>
  </body>
</html>
"""
    (out_dir / '404.html').write_text(not_found_html, encoding='utf-8')

    favicon_src = out_dir / 'static' / 'assets' / 'aa-plastics-favicon.png'
    favicon_dst = out_dir / 'favicon.ico'
    if favicon_src.exists():
        try:
            from PIL import Image
            with Image.open(favicon_src) as im:
                im.save(favicon_dst, format='ICO', sizes=[(32, 32), (16, 16)])
        except Exception:
            shutil.copy2(favicon_src, favicon_dst)


def main() -> None:
    if OUT_DIR.exists():
        shutil.rmtree(OUT_DIR)
    OUT_DIR.mkdir(parents=True, exist_ok=True)

    # Copy all static assets
    static_out = OUT_DIR / 'static'
    for static_dir in settings.STATICFILES_DIRS:
        copy_tree_merge(Path(static_dir), static_out)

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

    rendered_pages = []
    for url_path, out_file, prefix in pages:
        resp = client.get(url_path)
        if resp.status_code != 200:
            raise RuntimeError(f'GET {url_path} returned {resp.status_code}')
        out_file.parent.mkdir(parents=True, exist_ok=True)
        rendered = rewrite_html(resp.content.decode('utf-8'), prefix, product_ids)
        out_file.write_text(rendered, encoding='utf-8')
        rendered_pages.append(rendered)

    copied_media = copy_referenced_media(Path(settings.MEDIA_ROOT), OUT_DIR / 'media', rendered_pages)
    write_cpanel_support_files(OUT_DIR, site.brand_name)

    if ZIP_PATH.exists():
        ZIP_PATH.unlink()
    with zipfile.ZipFile(ZIP_PATH, 'w', compression=zipfile.ZIP_DEFLATED) as zf:
        for file_path in sorted(OUT_DIR.rglob('*')):
            if file_path.is_file():
                zf.write(file_path, file_path.relative_to(OUT_DIR))

    total_files = sum(1 for p in OUT_DIR.rglob('*') if p.is_file())
    zip_mb = ZIP_PATH.stat().st_size / (1024 * 1024)
    print(
        f'Exported {len(pages)} HTML pages, {copied_media} referenced media files, '
        f'and {total_files} total files to {OUT_DIR}'
    )
    print(f'Created zip package: {ZIP_PATH} ({zip_mb:.2f} MB)')


if __name__ == '__main__':
    main()
