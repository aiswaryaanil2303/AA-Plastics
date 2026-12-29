import os
from django.conf import settings
from django.contrib import messages
from django.contrib.admin.views.decorators import staff_member_required
from django.contrib.auth import authenticate, get_user_model, login, logout
from django.contrib.auth.forms import SetPasswordForm
from django.contrib.auth.tokens import default_token_generator
from django.core.mail import send_mail
from django.db.models import Q
from django.http import Http404
from django.shortcuts import get_object_or_404, redirect, render
from django.urls import reverse
from django.utils.encoding import force_bytes, force_str
from django.utils.http import url_has_allowed_host_and_scheme, urlsafe_base64_decode, urlsafe_base64_encode
from django.views.decorators.http import require_POST
from .forms import (
    AboutJourneyStepForm,
    AboutPageSettingsForm,
    GalleryItemForm,
    GalleryPageSettingsForm,
    HomePageSettingsForm,
    MetricItemForm,
    PetSubcategoryForm,
    ProductCategoryCardForm,
    ProductForm,
    ProductsPageSettingsForm,
    QualityPillarForm,
    ServiceGuaranteeForm,
    ServiceItemForm,
    ServicesPageSettingsForm,
    SiteBrandForm,
    TestimonialForm,
    WhyChooseItemForm,
)
from .models import (
    AboutJourneyStep,
    GalleryItem,
    MetricItem,
    PetSubcategory,
    Product,
    ProductCategoryCard,
    QualityPillar,
    QuoteInquiry,
    ServiceGuarantee,
    ServiceItem,
    SiteSettings,
    Testimonial,
    WhyChooseItem,
)

ITEM_REGISTRY = {
    'subcategory': {
        'model': PetSubcategory,
        'form': PetSubcategoryForm,
        'title': 'PET Sub-Category',
        'return_url': 'core:dashboard_products',
    },
    'category_card': {
        'model': ProductCategoryCard,
        'form': ProductCategoryCardForm,
        'title': 'Home Category Card',
        'return_url': 'core:dashboard_home',
    },
    'metric': {
        'model': MetricItem,
        'form': MetricItemForm,
        'title': 'KPI Metric',
        'return_url': 'core:dashboard_home',
    },
    'why_choose': {
        'model': WhyChooseItem,
        'form': WhyChooseItemForm,
        'title': 'Why Choose Us Card',
        'return_url': 'core:dashboard_home',
    },
    'service': {
        'model': ServiceItem,
        'form': ServiceItemForm,
        'title': 'Service Item',
        'return_url': 'core:dashboard_services',
    },
    'gallery': {
        'model': GalleryItem,
        'form': GalleryItemForm,
        'title': 'Gallery Photo',
        'return_url': 'core:dashboard_gallery',
    },
    'testimonial': {
        'model': Testimonial,
        'form': TestimonialForm,
        'title': 'Client Testimonial',
        'return_url': 'core:dashboard_home',
    },
    'journey': {
        'model': AboutJourneyStep,
        'form': AboutJourneyStepForm,
        'title': 'Journey Milestone',
        'return_url': 'core:dashboard_about',
    },
    'quality_pillar': {
        'model': QualityPillar,
        'form': QualityPillarForm,
        'title': 'Quality Pillar',
        'return_url': 'core:dashboard_about',
    },
    'guarantee': {
        'model': ServiceGuarantee,
        'form': ServiceGuaranteeForm,
        'title': 'Service Guarantee',
        'return_url': 'core:dashboard_services',
    },
}


def _dash_ctx(site, section, **extra):
    return {
        'site': site,
        'dash_section': section,
        'new_inquiries_count': QuoteInquiry.objects.filter(status='new').count(),
        **extra,
    }


def dashboard_login(request):
    site = SiteSettings.load()
    if request.user.is_authenticated and request.user.is_staff:
        return redirect('core:dashboard_overview')

    error = ''
    if request.method == 'POST':
        identifier = request.POST.get('username', '').strip()
        password = request.POST.get('password', '')
        user = authenticate(request, username=identifier, password=password)
        if user is None and identifier:
            User = get_user_model()
            matched = (
                User.objects.filter(is_staff=True, is_active=True)
                .filter(Q(username__iexact=identifier) | Q(email__iexact=identifier))
                .first()
            )
            if matched is not None:
                user = authenticate(request, username=matched.username, password=password)
        if user is not None and user.is_staff:
            login(request, user)
            next_url = request.GET.get('next') or 'core:dashboard_overview'
            return redirect(next_url)
        error = 'Invalid staff username or password.'

    return render(request, 'dashboard/login.html', {'site': site, 'error': error})


@require_POST
def dashboard_logout(request):
    logout(request)
    return redirect('core:dashboard_login')


def dashboard_forgot_password(request):
    site = SiteSettings.load()
    sent = False
    if request.method == 'POST':
        identifier = request.POST.get('identifier', '').strip()
        if identifier:
            User = get_user_model()
            matches = User.objects.filter(is_staff=True, is_active=True).filter(
                Q(username__iexact=identifier) | Q(email__iexact=identifier)
            )
            for user in matches:
                if not user.email:
                    continue
                uid = urlsafe_base64_encode(force_bytes(user.pk))
                token = default_token_generator.make_token(user)
                reset_path = reverse('core:dashboard_reset_confirm', kwargs={'uidb64': uid, 'token': token})
                reset_url = request.build_absolute_uri(reset_path)
                send_mail(
                    subject=f'{site.brand_name} Admin Password Reset',
                    message=(
                        f'Hello {user.username},\n\n'
                        f'Click the link below to reset your {site.brand_name} Admin password:\n'
                        f'{reset_url}\n\n'
                        'If you did not request this, you can safely ignore this message.'
                    ),
                    from_email=settings.DEFAULT_FROM_EMAIL,
                    recipient_list=[user.email],
                    fail_silently=True,
                )
        sent = True

    return render(
        request,
        'dashboard/forgot_password.html',
        {
            'site': site,
            'sent': sent,
            'smtp_configured': bool(os.environ.get('EMAIL_HOST')),
        },
    )


def dashboard_reset_confirm(request, uidb64, token):
    site = SiteSettings.load()
    User = get_user_model()
    user = None
    try:
        uid = force_str(urlsafe_base64_decode(uidb64))
        user = User.objects.get(pk=uid, is_staff=True, is_active=True)
    except (TypeError, ValueError, OverflowError, User.DoesNotExist):
        user = None

    validlink = user is not None and default_token_generator.check_token(user, token)
    done = False
    form = SetPasswordForm(user, request.POST or None) if validlink else None

    if validlink and request.method == 'POST' and form.is_valid():
        form.save()
        done = True

    return render(
        request,
        'dashboard/reset_confirm.html',
        {
            'site': site,
            'validlink': validlink,
            'done': done,
            'form': form,
        },
    )


@staff_member_required(login_url='core:dashboard_login')
def dashboard_overview(request):
    site = SiteSettings.load()
    return render(
        request,
        'dashboard/overview.html',
        _dash_ctx(
            site,
            'overview',
            products_count=Product.objects.filter(is_active=True).count(),
            total_products=Product.objects.count(),
            services_count=ServiceItem.objects.filter(is_active=True).count(),
            gallery_count=GalleryItem.objects.filter(is_active=True).count(),
            testimonials_count=Testimonial.objects.filter(is_active=True).count(),
            recent_inquiries=QuoteInquiry.objects.all()[:6],
            recent_products=Product.objects.order_by('-created_at')[:6],
        ),
    )


@staff_member_required(login_url='core:dashboard_login')
def dashboard_products(request):
    site = SiteSettings.load()
    products_form = ProductsPageSettingsForm(instance=site)
    if request.method == 'POST':
        products_form = ProductsPageSettingsForm(request.POST, request.FILES, instance=site)
        if products_form.is_valid():
            products_form.save()
            messages.success(request, 'Products page banner & headings updated.')
            return redirect('core:dashboard_products')

    cat_filter = request.GET.get('category', '').strip().lower()
    qs = Product.objects.prefetch_related('subcategories').order_by('display_order', 'name')
    if cat_filter in ('pet', 'hdpe', 'jar'):
        qs = qs.filter(category=cat_filter)

    return render(
        request,
        'dashboard/products.html',
        _dash_ctx(
            site,
            'products',
            products=qs,
            cat_filter=cat_filter,
            subcategories=PetSubcategory.objects.order_by('display_order', 'label'),
            products_form=products_form,
        ),
    )


def _safe_next_url(request, fallback: str) -> str:
    candidate = request.POST.get('next') or request.GET.get('next') or ''
    if candidate and url_has_allowed_host_and_scheme(candidate, allowed_hosts={request.get_host()}):
        return candidate
    return fallback


@staff_member_required(login_url='core:dashboard_login')
def dashboard_product_edit(request, pk=None):
    site = SiteSettings.load()
    instance = get_object_or_404(Product, pk=pk) if pk else None
    next_url = _safe_next_url(request, 'core:dashboard_products')
    form = ProductForm(request.POST or None, request.FILES or None, instance=instance)
    if request.method == 'POST' and form.is_valid():
        obj = form.save()
        messages.success(request, f'Saved "{obj.name}".')
        return redirect(next_url)

    return render(
        request,
        'dashboard/product_form.html',
        _dash_ctx(
            site,
            'products',
            form=form,
            product=instance,
            next_url=request.GET.get('next', ''),
            preview_url=instance.resolved_img if instance else '',
        ),
    )


@staff_member_required(login_url='core:dashboard_login')
@require_POST
def dashboard_product_toggle(request, pk):
    obj = get_object_or_404(Product, pk=pk)
    obj.is_active = not obj.is_active
    obj.save(update_fields=['is_active'])
    state = 'visible' if obj.is_active else 'hidden'
    messages.success(request, f'"{obj.name}" is now {state}.')
    return redirect(_safe_next_url(request, 'core:dashboard_products'))


@staff_member_required(login_url='core:dashboard_login')
@require_POST
def dashboard_product_delete(request, pk):
    obj = get_object_or_404(Product, pk=pk)
    name = obj.name
    obj.delete()
    messages.success(request, f'Deleted "{name}".')
    return redirect(_safe_next_url(request, 'core:dashboard_products'))


@staff_member_required(login_url='core:dashboard_login')
def dashboard_home(request):
    site = SiteSettings.load()
    form = HomePageSettingsForm(request.POST or None, request.FILES or None, instance=site)
    if request.method == 'POST' and form.is_valid():
        form.save()
        messages.success(request, 'Home page copy & media updated.')
        return redirect('core:dashboard_home')

    return render(
        request,
        'dashboard/home_page.html',
        _dash_ctx(
            site,
            'home',
            form=form,
            metrics=MetricItem.objects.filter(page='home'),
            why_items=WhyChooseItem.objects.all(),
            category_cards=ProductCategoryCard.objects.all(),
            testimonials=Testimonial.objects.all(),
        ),
    )


@staff_member_required(login_url='core:dashboard_login')
def dashboard_about(request):
    site = SiteSettings.load()
    form = AboutPageSettingsForm(request.POST or None, request.FILES or None, instance=site)
    if request.method == 'POST' and form.is_valid():
        form.save()
        messages.success(request, 'About page content & photos updated.')
        return redirect('core:dashboard_about')

    return render(
        request,
        'dashboard/about_page.html',
        _dash_ctx(
            site,
            'about',
            form=form,
            journey_steps=AboutJourneyStep.objects.all(),
            quality_pillars=QualityPillar.objects.all(),
        ),
    )


@staff_member_required(login_url='core:dashboard_login')
def dashboard_services(request):
    site = SiteSettings.load()
    form = ServicesPageSettingsForm(request.POST or None, request.FILES or None, instance=site)
    if request.method == 'POST' and form.is_valid():
        form.save()
        messages.success(request, 'Services page content & photo updated.')
        return redirect('core:dashboard_services')

    return render(
        request,
        'dashboard/services_page.html',
        _dash_ctx(
            site,
            'services',
            form=form,
            services_list=ServiceItem.objects.all(),
            metrics=MetricItem.objects.filter(page='services'),
            guarantees=ServiceGuarantee.objects.all(),
        ),
    )


@staff_member_required(login_url='core:dashboard_login')
def dashboard_gallery(request):
    site = SiteSettings.load()
    form = GalleryPageSettingsForm(request.POST or None, request.FILES or None, instance=site)
    if request.method == 'POST' and form.is_valid():
        form.save()
        messages.success(request, 'Gallery page banner & copy updated.')
        return redirect('core:dashboard_gallery')

    return render(
        request,
        'dashboard/gallery_page.html',
        _dash_ctx(
            site,
            'gallery',
            form=form,
            gallery_items=GalleryItem.objects.all(),
        ),
    )


@staff_member_required(login_url='core:dashboard_login')
def dashboard_brand(request):
    site = SiteSettings.load()
    form = SiteBrandForm(request.POST or None, request.FILES or None, instance=site)
    if request.method == 'POST' and form.is_valid():
        form.save()
        messages.success(request, 'Brand, logo & contact details updated across all pages.')
        return redirect('core:dashboard_brand')

    return render(request, 'dashboard/brand_page.html', _dash_ctx(site, 'brand', form=form))


@staff_member_required(login_url='core:dashboard_login')
def dashboard_inquiries(request):
    site = SiteSettings.load()
    if request.method == 'POST':
        inq = get_object_or_404(QuoteInquiry, pk=request.POST.get('inquiry_id'))
        action = request.POST.get('action')
        if action == 'delete':
            inq.delete()
            messages.success(request, 'Inquiry deleted.')
        else:
            new_status = request.POST.get('status')
            valid = {c[0] for c in QuoteInquiry.STATUS_CHOICES}
            if new_status in valid:
                inq.status = new_status
                inq.save(update_fields=['status'])
                messages.success(request, f'Updated status for {inq.name}.')
        return redirect('core:dashboard_inquiries')

    return render(
        request,
        'dashboard/inquiries.html',
        _dash_ctx(
            site,
            'inquiries',
            inquiries=QuoteInquiry.objects.all(),
            status_choices=QuoteInquiry.STATUS_CHOICES,
        ),
    )


@staff_member_required(login_url='core:dashboard_login')
def dashboard_item_edit(request, kind, pk=None):
    cfg = ITEM_REGISTRY.get(kind)
    if cfg is None:
        raise Http404('Unknown item type.')
    site = SiteSettings.load()
    model_cls = cfg['model']
    form_cls = cfg['form']
    instance = get_object_or_404(model_cls, pk=pk) if pk else None
    form = form_cls(request.POST or None, request.FILES or None, instance=instance)
    if request.method == 'POST' and form.is_valid():
        form.save()
        messages.success(request, f"{cfg['title']} saved.")
        return redirect(cfg['return_url'])

    preview_url = getattr(instance, 'resolved_img', '') if instance else ''
    return render(
        request,
        'dashboard/item_form.html',
        _dash_ctx(
            site,
            'home',
            form=form,
            item_title=cfg['title'],
            is_edit=instance is not None,
            return_url=cfg['return_url'],
            preview_url=preview_url,
        ),
    )


@staff_member_required(login_url='core:dashboard_login')
@require_POST
def dashboard_item_delete(request, kind, pk):
    cfg = ITEM_REGISTRY.get(kind)
    if cfg is None:
        raise Http404('Unknown item type.')
    obj = get_object_or_404(cfg['model'], pk=pk)
    obj.delete()
    messages.success(request, f"{cfg['title']} deleted.")
    return redirect(cfg['return_url'])
