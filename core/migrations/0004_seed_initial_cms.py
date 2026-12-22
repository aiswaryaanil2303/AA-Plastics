from django.db import migrations
from core import seed


def seed_initial_cms(apps, schema_editor):
    SiteSettings = apps.get_model('core', 'SiteSettings')
    PetSubcategory = apps.get_model('core', 'PetSubcategory')
    Product = apps.get_model('core', 'Product')
    ProductCategoryCard = apps.get_model('core', 'ProductCategoryCard')
    MetricItem = apps.get_model('core', 'MetricItem')
    WhyChooseItem = apps.get_model('core', 'WhyChooseItem')
    ServiceItem = apps.get_model('core', 'ServiceItem')
    GalleryItem = apps.get_model('core', 'GalleryItem')
    Testimonial = apps.get_model('core', 'Testimonial')
    AboutJourneyStep = apps.get_model('core', 'AboutJourneyStep')
    QualityPillar = apps.get_model('core', 'QualityPillar')
    ServiceGuarantee = apps.get_model('core', 'ServiceGuarantee')

    SiteSettings.objects.get_or_create(pk=1)

    sub_map = {}
    for order, (slug, label) in enumerate(seed.SEED_PET_SUBCATEGORIES, start=1):
        sub_obj, _ = PetSubcategory.objects.get_or_create(
            slug=slug,
            defaults={'label': label, 'display_order': order, 'is_active': True},
        )
        sub_map[slug] = sub_obj

    for order, item in enumerate(seed.SEED_PRODUCTS, start=1):
        prod, _ = Product.objects.get_or_create(
            slug=item['slug'],
            defaults={
                'name': item['name'],
                'category': item['category'],
                'static_fallback': item['static_fallback'],
                'summary': item['summary'],
                'capacities': item['capacities'],
                'neck_finish': item['neck_finish'],
                'resin_grade': item['resin_grade'],
                'lead_time': item['lead_time'],
                'is_active': True,
                'display_order': order,
            },
        )
        for sub_slug in item.get('subcategories', []):
            if sub_slug in sub_map:
                prod.subcategories.add(sub_map[sub_slug])

    if not ProductCategoryCard.objects.exists():
        for order, item in enumerate(seed.SEED_CATEGORY_CARDS, start=1):
            ProductCategoryCard.objects.create(display_order=order, is_active=True, **item)

    if not MetricItem.objects.exists():
        for order, (page, val, lbl) in enumerate(seed.SEED_METRICS, start=1):
            MetricItem.objects.create(page=page, value=val, label=lbl, display_order=order, is_active=True)

    if not WhyChooseItem.objects.exists():
        for order, (num, kicker, title, desc) in enumerate(seed.SEED_WHY_CHOOSE, start=1):
            WhyChooseItem.objects.create(
                number=num,
                kicker=kicker,
                title=title,
                description=desc,
                display_order=order,
                is_active=True,
            )

    if not ServiceItem.objects.exists():
        for order, item in enumerate(seed.SEED_SERVICES, start=1):
            ServiceItem.objects.create(display_order=order, is_active=True, **item)

    if not GalleryItem.objects.exists():
        for order, (title, caption, static_fb, alt) in enumerate(seed.SEED_GALLERY, start=1):
            GalleryItem.objects.create(
                title=title,
                caption=caption,
                static_fallback=static_fb,
                alt=alt,
                display_order=order,
                is_active=True,
            )

    if not Testimonial.objects.exists():
        for order, (name, role, company, quote) in enumerate(seed.SEED_TESTIMONIALS, start=1):
            Testimonial.objects.create(
                name=name,
                role=role,
                company=company,
                quote=quote,
                display_order=order,
                is_active=True,
            )

    if not AboutJourneyStep.objects.exists():
        for order, (num, title, desc) in enumerate(seed.SEED_ABOUT_JOURNEY, start=1):
            AboutJourneyStep.objects.create(
                number=num,
                title=title,
                description=desc,
                display_order=order,
                is_active=True,
            )

    if not QualityPillar.objects.exists():
        for order, (num, kicker, title, desc, static_fb, alt) in enumerate(seed.SEED_QUALITY_PILLARS, start=1):
            QualityPillar.objects.create(
                number=num,
                kicker=kicker,
                title=title,
                description=desc,
                static_fallback=static_fb,
                alt=alt,
                display_order=order,
                is_active=True,
            )

    if not ServiceGuarantee.objects.exists():
        for order, (num, title, desc) in enumerate(seed.SEED_SERVICE_GUARANTEES, start=1):
            ServiceGuarantee.objects.create(
                number=num,
                title=title,
                description=desc,
                display_order=order,
                is_active=True,
            )


class Migration(migrations.Migration):

    dependencies = [
        ('core', '0003_aboutjourneystep_galleryitem_metricitem_and_more'),
    ]

    operations = [
        migrations.RunPython(seed_initial_cms, migrations.RunPython.noop),
    ]
