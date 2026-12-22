import json
import re
from datetime import date
from django.db import OperationalError
from django.core.exceptions import ValidationError
from django.core.validators import validate_email
from django.http import Http404, JsonResponse
from django.shortcuts import render
from django.views.decorators.http import require_GET, require_POST
from .forms import ProductForm
from .models import (
    AboutJourneyStep,
    GalleryItem,
    MetricItem,
    PetSubcategory,
    Product,
    ProductCategoryCard,
    QualityPillar,
    ServiceGuarantee,
    ServiceItem,
    SiteSettings,
    Testimonial,
    WhyChooseItem,
    QuoteInquiry,
)


def _get_site_settings() -> SiteSettings:
    try:
        return SiteSettings.load()
    except OperationalError:
        return SiteSettings()


def _get_brand_dict(site: SiteSettings) -> dict:
    return {
        'name': site.brand_name,
        'tagline': site.tagline,
        'established': site.established,
        'est_badge': site.est_badge,
        'phone': site.phone,
        'phone_href': site.phone_href,
        'whatsapp_number': site.whatsapp_number,
        'email': site.email,
        'address': site.address,
        'copyright': f'© {date.today().year} AA Plastics. All rights reserved.',
        'designed_by': site.designed_by,
        'resolved_logo': site.resolved_logo,
    }


def _get_products_for_view(include_inactive: bool = False):
    try:
        qs = Product.objects.all() if include_inactive else Product.objects.filter(is_active=True)
        return list(qs.prefetch_related('subcategories').order_by('display_order', 'name'))
    except OperationalError:
        return []


def _get_pet_subcategories():
    try:
        return list(PetSubcategory.objects.filter(is_active=True).order_by('display_order', 'label'))
    except OperationalError:
        return []


@require_GET
def home(request):
    site = _get_site_settings()
    all_products = _get_products_for_view(include_inactive=False)
    context = {
        'site': site,
        'brand': _get_brand_dict(site),
        'hero_metrics': MetricItem.objects.filter(page='home', is_active=True),
        'why_choose_us': WhyChooseItem.objects.filter(is_active=True),
        'services': ServiceItem.objects.filter(is_active=True),
        'product_categories': ProductCategoryCard.objects.filter(is_active=True),
        'total_products_count': len(all_products),
        'gallery_items': GalleryItem.objects.filter(is_active=True),
        'testimonials': Testimonial.objects.filter(is_active=True),
    }
    return render(request, 'core/home.html', context)


@require_GET
def about(request):
    site = _get_site_settings()
    context = {
        'site': site,
        'brand': _get_brand_dict(site),
        'journey_steps': AboutJourneyStep.objects.filter(is_active=True),
        'sustainability_pillars': QualityPillar.objects.filter(is_active=True),
    }
    return render(request, 'core/about.html', context)


@require_GET
def services(request):
    site = _get_site_settings()
    context = {
        'site': site,
        'brand': _get_brand_dict(site),
        'services_list': ServiceItem.objects.filter(is_active=True),
        'services_metrics': MetricItem.objects.filter(page='services', is_active=True),
        'services_highlights': ServiceGuarantee.objects.filter(is_active=True),
    }
    return render(request, 'core/services.html', context)


@require_GET
def products(request):
    site = _get_site_settings()
    is_staff = bool(request.user.is_authenticated and request.user.is_staff)
    all_products = _get_products_for_view(include_inactive=is_staff)
    subcategories = _get_pet_subcategories()
    requested_cat = request.GET.get('category', 'all').strip().lower()
    if requested_cat not in ('all', 'pet', 'hdpe', 'jar'):
        requested_cat = 'all'
    valid_subs = {s.slug for s in subcategories}
    requested_sub = request.GET.get('sub', 'all').strip().lower()
    if requested_sub not in valid_subs:
        requested_sub = 'all'
    elif requested_cat == 'all':
        requested_cat = 'pet'
    context = {
        'site': site,
        'brand': _get_brand_dict(site),
        'products': all_products,
        'total_products_count': len(all_products),
        'initial_category': requested_cat,
        'pet_subcategories': subcategories,
        'initial_subcategory': requested_sub,
        'is_staff': is_staff,
        'quick_product_form': ProductForm() if is_staff else None,
    }
    return render(request, 'core/products.html', context)


@require_GET
def product_detail(request, product_id):
    site = _get_site_settings()
    is_staff = bool(request.user.is_authenticated and request.user.is_staff)
    all_products = _get_products_for_view(include_inactive=is_staff)
    product = next(
        (
            item
            for item in all_products
            if item.slug == product_id or f'db-{item.pk}' == product_id or str(item.pk) == product_id
        ),
        None,
    )
    if product is None:
        raise Http404('Product not found.')

    related_products = [item for item in all_products if item.pk != product.pk and item.is_active][:4]
    context = {
        'site': site,
        'brand': _get_brand_dict(site),
        'product': product,
        'related_products': related_products,
        'is_staff': is_staff,
    }
    return render(request, 'core/product_detail.html', context)


@require_GET
def gallery(request):
    site = _get_site_settings()
    context = {
        'site': site,
        'brand': _get_brand_dict(site),
        'gallery_items': GalleryItem.objects.filter(is_active=True),
        'product_showcase': _get_products_for_view(include_inactive=False),
    }
    return render(request, 'core/gallery.html', context)


@require_POST
def submit_quote(request):
    if request.content_type and 'application/json' in request.content_type:
        try:
            payload = json.loads(request.body.decode('utf-8'))
        except json.JSONDecodeError:
            return JsonResponse({'ok': False, 'error': 'Invalid request payload.'}, status=400)
    else:
        payload = request.POST

    name = str(payload.get('name', '')).strip()
    phone = str(payload.get('phone', '')).strip()
    email = str(payload.get('email', '')).strip()
    company_volume = str(payload.get('company_volume', '')).strip()

    if len(name) < 2:
        return JsonResponse(
            {'ok': False, 'error': 'Please enter your name so our sales desk can address you.'},
            status=400,
        )

    digits_only = re.sub(r'\D', '', phone)
    if len(digits_only) < 7:
        return JsonResponse(
            {'ok': False, 'error': 'Please enter a valid phone or WhatsApp number.'},
            status=400,
        )

    if email:
        try:
            validate_email(email)
        except ValidationError:
            return JsonResponse(
                {'ok': False, 'error': 'Please enter a valid email address.'},
                status=400,
            )

    QuoteInquiry.objects.create(
        name=name[:120],
        phone=phone[:40],
        email=email[:254],
        company_volume=company_volume[:255],
    )

    return JsonResponse(
        {'ok': True, 'message': 'Thank you. Our Attingal team will call you shortly.'},
        status=201,
    )
