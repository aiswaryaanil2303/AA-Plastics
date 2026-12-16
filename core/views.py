import json
import re
from datetime import date
from django.core.exceptions import ValidationError
from django.core.validators import validate_email
from django.db import OperationalError
from django.http import Http404, JsonResponse
from django.shortcuts import render
from django.templatetags.static import static
from django.views.decorators.http import require_GET, require_POST
from .models import Product, QuoteInquiry

BRAND_INFO = {
    'name': 'A.A. Plastics',
    'tagline': 'Delivering quality products and services with excellence and innovation.',
    'established': 'Since 2005',
    'phone': '+91 8111863109',
    'phone_href': '+918111863109',
    'email': 'info@aaplastics.com',
    'address': 'A.A PLASTICS, PIPELINE ROAD, AVANAVANCHERY P.O, ATTINGAL, TRIVANDRUM, KERALA PIN: 695101',
    'copyright': f'© {date.today().year} AA Plastics. All rights reserved.',
    'designed_by': 'Designed by InspireZest Technologies Pvt Ltd',
}

HERO_METRICS = [
    {'value': '15+', 'label': 'Years Experience'},
    {'value': '500+', 'label': 'Happy Clients'},
    {'value': '1M+', 'label': 'Products Made'},
    {'value': 'Est. 2005', 'label': 'A.A. Plastics Factory · Kerala'},
]

WHY_CHOOSE_US = [
    {
        'id': 'advanced-machinery',
        'number': '01.',
        'kicker': 'Advanced Machinery',
        'title': 'Advanced Machinery',
        'description': 'Cutting-edge equipment ensures high precision manufacturing and faster production cycles.',
    },
    {
        'id': 'skilled-workforce',
        'number': '02.',
        'kicker': 'Skilled Workforce',
        'title': 'Expert Team',
        'description': 'Trained professionals committed to delivering flawless products with attention to every detail.',
    },
    {
        'id': 'client-success',
        'number': '03.',
        'kicker': 'Client Success',
        'title': 'Client-Centric',
        'description': 'We prioritize client needs and provide tailored solutions with exceptional service quality.',
    },
]

SERVICES = [
    {
        'id': 'custom-molding',
        'number': '01.',
        'title': 'Custom Molding',
        'description': 'Tailored plastic molding solutions for brands with unique requirements — from innovative shapes to premium finishes.',
        'inquiry_topic': 'Custom Molding',
        'static_img': 'images/plastic_mold_tooling_macro_1796464280508.jpg',
        'alt': 'Precision CNC-machined custom plastic blow mold cavities',
    },
    {
        'id': 'pet-hdpe-bottling',
        'number': '02.',
        'title': 'PET & HDPE Bottling',
        'description': 'Manufacturing premium-grade PET and HDPE bottles with superior durability and safety assurance.',
        'inquiry_topic': 'PET & HDPE Bottling',
        'static_img': 'images/plastic_blow_molding_line_1796464280044.jpg',
        'alt': 'Automated PET bottle stretch blow molding machine',
    },
    {
        'id': 'better-packing-solution',
        'number': '03.',
        'title': 'Better Packing Solution',
        'description': 'From concept to delivery — better packing solutions that enhance shelf presence and product protection.',
        'inquiry_topic': 'Better Packing Solution',
        'static_img': 'images/pet_bottle_conveyor_dark_1796464279557.jpg',
        'alt': 'Crystal-clear food-grade bottles on automated conveyor line',
    },
    {
        'id': 'virgin-food-grade-resins',
        'number': '04.',
        'title': 'Virgin Food-Grade Resins',
        'description': 'Molding crystal-clear bottles from 100% virgin food-grade resins for hygiene, clarity, and strength.',
        'inquiry_topic': 'Virgin Food-Grade Resins',
        'static_img': 'images/sustainable_rpet_preforms_1796619417405.jpg',
        'alt': 'Virgin food-grade PET pellets and translucent bottle preforms in stainless hopper',
    },
    {
        'id': 'bulk-fulfillment',
        'number': '05.',
        'title': 'Bulk Order Fulfillment',
        'description': 'High-capacity production facilities to handle large-scale orders with speed and quality.',
        'inquiry_topic': 'Bulk Order Fulfillment',
        'static_img': 'images/bulk_bottle_dispatch_bay_1796619417504.jpg',
        'alt': 'Shrink-wrapped pallets of food-grade PET bottles ready for bulk dispatch',
    },
    {
        'id': 'product-innovation',
        'number': '06.',
        'title': 'Product Innovation',
        'description': 'Our R&D team collaborates with clients to bring unique packaging concepts to life.',
        'inquiry_topic': 'Product Innovation',
        'static_img': 'images/bottle_precision_qc_lab_1796619418774.jpg',
        'alt': 'Digital vernier calipers measuring PET bottle neck tolerance in R&D lab',
    },
]

GALLERY_ITEMS = [
    {
        'id': 'stretch-blow-floor',
        'title': 'Stretch Blow Molding Line',
        'caption': 'Infrared preform heating & automated multi-cavity bottle forming.',
        'static_img': 'images/plastic_blow_molding_line_1796464280044.jpg',
        'alt': 'Automated PET plastic bottle stretch blow molding machine',
    },
    {
        'id': 'conveyor-inspection',
        'title': 'High-Speed Conveyor Line',
        'caption': 'Crystal-clear PET beverage bottles aligned for inline quality checks.',
        'static_img': 'images/pet_bottle_conveyor_dark_1796464279557.jpg',
        'alt': 'Clear PET bottles moving along stainless steel factory conveyor',
    },
    {
        'id': 'cnc-mold-cavity',
        'title': 'CNC Mirror-Finish Mold Tooling',
        'caption': 'Custom precision stainless steel cavities built for tight neck tolerances.',
        'static_img': 'images/plastic_mold_tooling_macro_1796464280508.jpg',
        'alt': 'Mirror-finish stainless steel bottle blow mold cavity',
    },
    {
        'id': 'virgin-pet-preforms',
        'title': 'Virgin PET Preform Hoppers',
        'caption': 'Desiccant-dried 100% virgin food-grade PET resin hoppers in Attingal.',
        'static_img': 'images/sustainable_rpet_preforms_1796619417405.jpg',
        'alt': 'Virgin food-grade PET resin pellets and bottle preforms',
    },
    {
        'id': 'bulk-dispatch-bay',
        'title': 'High-Capacity Dispatch Bay',
        'caption': 'Shrink-wrapped palletized inventory staged for scheduled Kerala delivery.',
        'static_img': 'images/bulk_bottle_dispatch_bay_1796619417504.jpg',
        'alt': 'Palletized bottles staged in automated plastics factory warehouse',
    },
    {
        'id': 'qc-metrology-lab',
        'title': 'Inline QC & Metrology Lab',
        'caption': 'Digital thread calibration, top-load testing, and batch verification.',
        'static_img': 'images/bottle_precision_qc_lab_1796619418774.jpg',
        'alt': 'Precision caliper inspection on molded PET bottle neck',
    },
]

TESTIMONIALS = [
    {
        'id': 'rajesh-kumar',
        'name': 'Rajesh Kumar',
        'role': 'CEO',
        'company': 'FreshPack Ltd.',
        'quote': 'A.A. Plastics exceeded our expectations with exceptional quality and timely delivery. Their attention to detail is remarkable.',
    },
    {
        'id': 'priya-sharma',
        'name': 'Priya Sharma',
        'role': 'Director',
        'company': 'PureBev Co.',
        'quote': 'Outstanding service and innovative solutions. A.A. Plastics helped us create custom packaging that perfectly represents our brand.',
    },
    {
        'id': 'amit-patel',
        'name': 'Amit Patel',
        'role': 'Founder',
        'company': 'DrinkPure',
        'quote': 'The quality of their PET bottles is unmatched. Professional team, reliable delivery, and competitive pricing make them our preferred partner.',
    },
    {
        'id': 'sneha-reddy',
        'name': 'Sneha Reddy',
        'role': 'Marketing Head',
        'company': 'CleanCorp',
        'quote': 'A.A. Plastics transformed our packaging vision into reality. Their custom molding solutions gave us the competitive edge we needed.',
    },
    {
        'id': 'vikash-singh',
        'name': 'Vikash Singh',
        'role': 'Operations Manager',
        'company': 'FlexiPack',
        'quote': 'Reliable, efficient, and always on time. A.A. Plastics handles our bulk orders seamlessly, maintaining consistent quality throughout.',
    },
]


ABOUT_JOURNEY = [
    {
        'number': '01.',
        'title': 'Early Days',
        'description': 'Started with a small unit and a big dream — focused on quality and service since day one.',
    },
    {
        'number': '02.',
        'title': 'Rapid Expansion',
        'description': 'Invested in advanced molding machines, expanded team, and started bulk production for leading brands.',
    },
    {
        'number': '03.',
        'title': 'Nationwide Reach',
        'description': 'Built trusted relationships with brands across India, recognized for quality and on-time delivery.',
    },
    {
        'number': '04.',
        'title': 'Future Forward',
        'description': 'Constantly upgrading automated molding machinery and tooling to serve the next generation of brands.',
    },
]

SUSTAINABILITY_PILLARS = [
    {
        'number': '01.',
        'kicker': 'Virgin Material Grade',
        'title': '100% Virgin Resin Molding',
        'description': 'We mold exclusively with 100% virgin food-grade PET and HDPE resins to ensure superior clarity, hygiene, and bottle strength.',
        'static_img': 'images/sustainable_rpet_preforms_1796619417405.jpg',
        'alt': 'Virgin food-grade PET resin pellets and translucent bottle preforms',
    },
    {
        'number': '02.',
        'kicker': 'Consistent Production',
        'title': 'Modern Automated Operations',
        'description': 'Our facility runs automated stretch blow-molding machinery and inline inspection checks to maintain uniform wall thickness on every batch.',
        'static_img': 'images/bottle_precision_qc_lab_1796619418774.jpg',
        'alt': 'Precision quality control and automated manufacturing operations at A.A. Plastics',
    },
]


PRODUCT_CATEGORIES = [
    {
        'id': 'pet',
        'number': '01.',
        'title': 'PET Bottles',
        'subtitle': 'Crystal-Clear Virgin PET',
        'description': 'Food-grade PET bottles for mineral water, beverages, edible oils, sauces, home care, and personal care packaging.',
        'static_img': 'assets/products/product-04-clear-ribbed-water.jpg',
        'alt': 'Clear PET bottles manufactured by A.A. Plastics',
    },
    {
        'id': 'hdpe',
        'number': '02.',
        'title': 'HDPE Bottles',
        'subtitle': 'High-Density Opaque Containers',
        'description': 'Durable, chemical-resistant HDPE bottles built for dairy, agro-care, pharmaceuticals, and household liquids.',
        'static_img': 'assets/products/product-03-white-ribbed.jpg',
        'alt': 'Opaque white HDPE bottles manufactured by A.A. Plastics',
    },
    {
        'id': 'jar',
        'number': '03.',
        'title': 'PET Jars',
        'subtitle': 'Wide-Mouth Food & Storage Jars',
        'description': 'Clarity-rich wide-mouth PET jars engineered for honey, spices, confectionery, dry fruits, and specialty foods.',
        'static_img': 'assets/products/product-13-wide-mouth-ribbed-jar.jpg',
        'alt': 'Wide-mouth PET jars manufactured by A.A. Plastics',
    },
]

PET_SUBCATEGORIES = [
    {'id': '1000ml-bottle', 'label': '1000ml Bottle'},
    {'id': '500ml-bottle', 'label': '500ml Bottle'},
    {'id': 'edible-oil', 'label': 'Edible Oil Bottles'},
    {'id': 'chemical', 'label': 'Chemical Bottles'},
    {'id': 'thinner-turpentine', 'label': 'Thinner - Turpentine Bottles'},
    {'id': 'soda', 'label': 'Soda Bottles'},
    {'id': 'dishwash-handwash', 'label': 'Dishwash - Handwash Bottles'},
    {'id': 'pharma', 'label': 'Pharma Bottles'},
    {'id': 'juice', 'label': 'Juice Bottles'},
    {'id': 'honey', 'label': 'Honey Bottles'},
]

CATALOG_PRODUCTS = [
    {
        'id': 'ergonomic-swirl-contour',
        'name': 'Ergonomic Swirl Contour Bottle',
        'category': 'pet',
        'category_label': 'PET Bottle',
        'subcategories': ['dishwash-handwash', '500ml-bottle', '1000ml-bottle'],
        'img_url': 'assets/products/product-01-swirl-contour.jpg',
        'is_static': True,
        'summary': 'Curved ergonomic dishwash and liquid detergent PET bottle with molded swirl grip ribs for effortless pouring.',
        'capacities': '500 ml, 750 ml, 1 L',
        'neck_finish': '28 mm PCO / Flip-Top',
        'resin_grade': 'Virgin Crystal-Clear PET',
        'lead_time': '5–7 Business Days',
    },
    {
        'id': 'ergonomic-trigger-spray',
        'name': 'Ergonomic Trigger Spray Bottle',
        'category': 'pet',
        'category_label': 'PET Bottle',
        'subcategories': ['chemical', '500ml-bottle'],
        'img_url': 'assets/products/product-02-trigger-spray.jpg',
        'is_static': True,
        'summary': 'Contoured finger-grip spray bottle engineered for surface cleaners, sanitizers, glass care, and home care triggers.',
        'capacities': '500 ml, 750 ml',
        'neck_finish': '28/410 Trigger Neck',
        'resin_grade': 'Chemical-Resistant Virgin PET',
        'lead_time': '5–7 Business Days',
    },
    {
        'id': 'opaque-white-ribbed',
        'name': 'Opaque White Ribbed Bottle',
        'category': 'hdpe',
        'category_label': 'HDPE Bottle',
        'subcategories': [],
        'img_url': 'assets/products/product-03-white-ribbed.jpg',
        'is_static': True,
        'summary': 'High-opacity white ribbed bottle built for light-sensitive dairy, agro-care, and household chemical formulations.',
        'capacities': '500 ml, 1 L',
        'neck_finish': '28 mm / 38 mm Screw Neck',
        'resin_grade': 'Food-Grade High-Density PE / Opaque',
        'lead_time': '5–7 Business Days',
    },
    {
        'id': 'classic-ribbed-water',
        'name': 'Classic Ribbed Water Bottle',
        'category': 'pet',
        'category_label': 'PET Bottle',
        'subcategories': ['500ml-bottle', '1000ml-bottle', 'soda'],
        'img_url': 'assets/products/product-04-clear-ribbed-water.jpg',
        'is_static': True,
        'summary': 'Lightweight horizontal-ribbed mineral water bottle offering high top-load crush strength for high-speed bottling lines.',
        'capacities': '500 ml, 1 L, 2 L',
        'neck_finish': '28 mm PCO 1881',
        'resin_grade': 'Food-Grade Virgin PET (IS 14543)',
        'lead_time': '3–5 Business Days',
    },
    {
        'id': 'tall-flat-cylinder',
        'name': 'Tall Flat-Shoulder Cylinder Bottle',
        'category': 'pet',
        'category_label': 'PET Bottle',
        'subcategories': ['dishwash-handwash', '500ml-bottle', 'pharma'],
        'img_url': 'assets/products/product-05-tall-flat-cylinder.jpg',
        'is_static': True,
        'summary': 'Sleek straight-walled cylindrical bottle with crisp flat shoulders for lotions, toners, handwash, and personal care.',
        'capacities': '200 ml, 300 ml, 500 ml',
        'neck_finish': '24/410 & 28/410',
        'resin_grade': 'Cosmetic-Grade Crystal PET',
        'lead_time': '5–7 Business Days',
    },
    {
        'id': 'slim-round-shoulder',
        'name': 'Slim Round-Shoulder Bottle',
        'category': 'pet',
        'category_label': 'PET Bottle',
        'subcategories': ['juice', 'pharma'],
        'img_url': 'assets/products/product-06-slim-round-shoulder.jpg',
        'is_static': True,
        'summary': 'Slender tall silhouette with smooth round shoulders designed for hair oils, mist sprays, and premium beverages.',
        'capacities': '150 ml, 250 ml, 400 ml',
        'neck_finish': '24/410 Screw / Mist',
        'resin_grade': 'Food & Cosmetic Grade PET',
        'lead_time': '5–7 Business Days',
    },
    {
        'id': 'ribbed-globe-round',
        'name': 'Ribbed Globe Round Bottle',
        'category': 'pet',
        'category_label': 'PET Bottle',
        'subcategories': ['honey', 'juice', '500ml-bottle'],
        'img_url': 'assets/products/product-07-ribbed-globe.jpg',
        'is_static': True,
        'summary': 'Compact spherical ribbed bottle ideal for honey, specialty juices, confectionery, and boutique food packaging.',
        'capacities': '200 ml, 300 ml, 500 ml',
        'neck_finish': '28 mm / 38 mm CTC',
        'resin_grade': 'Food-Grade Virgin PET',
        'lead_time': '5–7 Business Days',
    },
    {
        'id': 'emerald-ribbed-oil',
        'name': 'Emerald Ribbed Edible Oil Bottle',
        'category': 'pet',
        'category_label': 'PET Bottle',
        'subcategories': ['edible-oil', '500ml-bottle', '1000ml-bottle'],
        'img_url': 'assets/products/product-08-green-ribbed-oil.jpg',
        'is_static': True,
        'summary': 'UV-tinted green ribbed bottle crafted to protect coconut oil, sesame oil, herbal oils, and specialty liquids.',
        'capacities': '500 ml, 1 L',
        'neck_finish': '28 mm Oil-Spout Neck',
        'resin_grade': 'Food-Grade Tinted Virgin PET',
        'lead_time': '5–7 Business Days',
    },
    {
        'id': 'tall-boston-round',
        'name': 'Tall Boston Round Bullet Bottle',
        'category': 'pet',
        'category_label': 'PET Bottle',
        'subcategories': ['pharma', 'juice', '500ml-bottle'],
        'img_url': 'assets/products/product-09-tall-boston-round.jpg',
        'is_static': True,
        'summary': 'Smooth unribbed rounded-shoulder bottle offering a clean 360-degree label panel for cosmetics, syrups, and beverages.',
        'capacities': '300 ml, 500 ml, 750 ml',
        'neck_finish': '24/410 & 28/410',
        'resin_grade': 'Food & Pharma Grade Virgin PET',
        'lead_time': '5–7 Business Days',
    },
    {
        'id': 'compact-flat-cylinder',
        'name': 'Compact Flat-Shoulder Cylinder Bottle',
        'category': 'pet',
        'category_label': 'PET Bottle',
        'subcategories': ['pharma', 'chemical', 'thinner-turpentine'],
        'img_url': 'assets/products/product-10-short-flat-cylinder.jpg',
        'is_static': True,
        'summary': 'Compact straight-sided flat-shoulder bottle tailored for serums, travel-size toiletries, concentrates, and oils.',
        'capacities': '100 ml, 150 ml, 200 ml',
        'neck_finish': '20/410 & 24/410',
        'resin_grade': 'Cosmetic-Grade Virgin PET',
        'lead_time': '5–7 Business Days',
    },
    {
        'id': 'square-faceted-long-neck',
        'name': 'Square Faceted Long-Neck Bottle',
        'category': 'pet',
        'category_label': 'PET Bottle',
        'subcategories': ['edible-oil', 'thinner-turpentine', '500ml-bottle', '1000ml-bottle'],
        'img_url': 'assets/products/product-11-square-long-neck.jpg',
        'is_static': True,
        'summary': 'Sharp chamfered square profile with an elongated pouring neck for gourmet sauces, vinegar, syrups, and spirits.',
        'capacities': '500 ml, 750 ml, 1 L',
        'neck_finish': '28 mm ROPP / Tamper-Evident',
        'resin_grade': 'Food-Grade Heavy-Wall PET',
        'lead_time': '7–10 Business Days',
    },
    {
        'id': 'tall-red-cap-spice-jar',
        'name': 'Tall Cylindrical Spice & Pantry PET Jar',
        'category': 'jar',
        'category_label': 'PET Jar',
        'subcategories': [],
        'img_url': 'assets/products/product-12-tall-red-cap-jar.jpg',
        'is_static': True,
        'summary': 'Crystal-clear tall cylindrical PET jar with a glossy red screw lid for spices, pulses, dry fruits, and pantry storage.',
        'capacities': '500 ml, 750 ml, 1 L',
        'neck_finish': '73 mm Wide-Mouth Screw',
        'resin_grade': 'Food-Grade Virgin PET',
        'lead_time': '5–7 Business Days',
    },
    {
        'id': 'wide-mouth-ribbed-storage-jar',
        'name': 'Wide-Mouth Ribbed Storage PET Jar',
        'category': 'jar',
        'category_label': 'PET Jar',
        'subcategories': [],
        'img_url': 'assets/products/product-13-wide-mouth-ribbed-jar.jpg',
        'is_static': True,
        'summary': 'Heavy-duty wide-mouth ribbed PET jar with airtight red screw closure, ideal for pickles, snacks, dry fruits, and bulk foods.',
        'capacities': '1 L, 2 L, 3 L, 5 L',
        'neck_finish': '96 mm / 110 mm Wide-Mouth',
        'resin_grade': 'Food-Grade High-Clarity Virgin PET',
        'lead_time': '5–7 Business Days',
    },
    {
        'id': 'compact-wide-mouth-jar',
        'name': 'Compact Wide-Mouth PET Jar',
        'category': 'jar',
        'category_label': 'PET Jar',
        'subcategories': [],
        'img_url': 'assets/products/product-14-compact-red-cap-jar.jpg',
        'is_static': True,
        'summary': 'Low-profile wide-mouth PET jar with ribbed red screw cap crafted for honey, ghee, spreads, creams, and gourmet samples.',
        'capacities': '100 ml, 200 ml, 250 ml',
        'neck_finish': '73 mm / 83 mm Ribbed Cap',
        'resin_grade': 'Food & Cosmetic Grade Virgin PET',
        'lead_time': '5–7 Business Days',
    },
    {
        'id': 'conical-shoulder-ribbed',
        'name': 'Conical-Shoulder Ribbed PET Bottle',
        'category': 'pet',
        'category_label': 'PET Bottle',
        'subcategories': ['500ml-bottle', '1000ml-bottle', 'edible-oil', 'juice', 'soda'],
        'img_url': 'assets/products/product-15-conical-ribbed-bottle.jpg',
        'is_static': True,
        'summary': 'High-clarity tapered-shoulder PET bottle with reinforced horizontal waist ribs for water, juices, edible oils, and beverages.',
        'capacities': '500 ml, 1 L',
        'neck_finish': '28 mm PCO / ROPP',
        'resin_grade': 'Food-Grade Virgin PET',
        'lead_time': '3–5 Business Days',
    },
]


def _get_catalog_products():
    try:
        db_products = Product.objects.filter(is_active=True)
        has_db_products = db_products.exists()
    except OperationalError:
        has_db_products = False

    if has_db_products:
        items = []
        for product in db_products:
            items.append({
                'id': f'db-{product.pk}',
                'name': product.name,
                'category': product.category,
                'category_label': product.get_category_display(),
                'resolved_img': (
                    product.image.url
                    if product.image
                    else static('images/pet_bottle_conveyor_dark_1796464279557.jpg')
                ),
                'summary': product.summary,
                'capacities': product.capacities,
                'neck_finish': product.neck_finish,
                'resin_grade': product.resin_grade,
                'lead_time': product.lead_time,
                'subcategories_str': '',
            })
        return items

    return [
        {
            **item,
            'resolved_img': f"{static(item['img_url'])}?v=20261216",
            'subcategories_str': ' '.join(item.get('subcategories', [])),
        }
        for item in CATALOG_PRODUCTS
    ]


@require_GET
def home(request):
    all_products = _get_catalog_products()
    context = {
        'brand': BRAND_INFO,
        'hero_metrics': HERO_METRICS,
        'why_choose_us': WHY_CHOOSE_US,
        'services': SERVICES,
        'product_categories': PRODUCT_CATEGORIES,
        'total_products_count': len(all_products),
        'gallery_items': GALLERY_ITEMS,
        'testimonials': TESTIMONIALS,
    }
    return render(request, 'core/home.html', context)


@require_GET
def about(request):
    context = {
        'brand': BRAND_INFO,
        'journey_steps': ABOUT_JOURNEY,
        'sustainability_pillars': SUSTAINABILITY_PILLARS,
    }
    return render(request, 'core/about.html', context)


SERVICES_PAGE_ITEMS = [
    {
        'id': 'custom-molding',
        'number': '01',
        'title': 'Custom Molding',
        'description': 'Tailored plastic molding solutions for brands with unique requirements — from innovative shapes to premium finishes that set your products apart.',
        'inquiry_topic': 'Custom Molding',
        'static_img': 'images/plastic_mold_tooling_macro_1796464280508.jpg',
        'alt': 'Precision CNC-machined custom plastic blow mold cavities',
    },
    {
        'id': 'pet-hdpe-bottling',
        'number': '02',
        'title': 'PET & HDPE Bottling',
        'description': 'Manufacturing premium-grade PET and HDPE bottles with superior durability, safety assurance, and consistent quality standards.',
        'inquiry_topic': 'PET & HDPE Bottling',
        'static_img': 'images/plastic_blow_molding_line_1796464280044.jpg',
        'alt': 'Automated PET bottle stretch blow molding machine',
    },
    {
        'id': 'better-packing-solution',
        'number': '03',
        'title': 'Better Packing Solution',
        'description': 'From initial concept to final delivery — we deliver better packing solutions that enhance shelf presence and optimize functionality.',
        'inquiry_topic': 'Better Packing Solution',
        'static_img': 'images/pet_bottle_conveyor_dark_1796464279557.jpg',
        'alt': 'Crystal-clear food-grade bottles on automated conveyor line',
    },
    {
        'id': 'virgin-food-grade-resins',
        'number': '04',
        'title': 'Virgin Food-Grade Resins',
        'description': 'Every bottle is molded using 100% virgin food-grade PET and HDPE resins for optical clarity, hygiene, and structural strength.',
        'inquiry_topic': 'Virgin Food-Grade Resins',
        'static_img': 'images/sustainable_rpet_preforms_1796619417405.jpg',
        'alt': 'Virgin food-grade PET pellets and translucent bottle preforms in stainless hopper',
    },
    {
        'id': 'bulk-order-fulfillment',
        'number': '05',
        'title': 'Bulk Order Fulfillment',
        'description': 'High-capacity production facilities equipped to handle and deliver large-scale bulk orders with exceptional speed and unwavering quality.',
        'inquiry_topic': 'Bulk Order Fulfillment',
        'static_img': 'images/bulk_bottle_dispatch_bay_1796619417504.jpg',
        'alt': 'Shrink-wrapped pallets of food-grade PET bottles ready for bulk dispatch',
    },
    {
        'id': 'product-innovation',
        'number': '06',
        'title': 'Product Innovation',
        'description': 'Our dedicated R&D team collaborates closely with clients to transform unique packaging concepts into market-ready innovative solutions.',
        'inquiry_topic': 'Product Innovation',
        'static_img': 'images/bottle_precision_qc_lab_1796619418774.jpg',
        'alt': 'Digital vernier calipers measuring PET bottle neck tolerance in R&D lab',
    },
]

SERVICES_METRICS = [
    {'value': '500+', 'label': 'Happy Clients'},
    {'value': '15+', 'label': 'Years Experience'},
    {'value': '1M+', 'label': 'Products Delivered'},
    {'value': '24/7', 'label': 'Support Available'},
]

SERVICES_HIGHLIGHTS = [
    {
        'number': '01.',
        'title': 'Premium Quality',
        'description': 'Stringent inline metrology, virgin food-grade resins, and consistent bottle wall uniformity.',
    },
    {
        'number': '02.',
        'title': 'Fast Delivery',
        'description': 'High-capacity molding lines and palletized dispatch bays built for reliable on-time schedules.',
    },
    {
        'number': '03.',
        'title': 'Customer Satisfaction',
        'description': 'Responsive custom tooling support and dedicated service from concept through bulk supply.',
    },
]


@require_GET
def services(request):
    context = {
        'brand': BRAND_INFO,
        'services_list': SERVICES_PAGE_ITEMS,
        'services_metrics': SERVICES_METRICS,
        'services_highlights': SERVICES_HIGHLIGHTS,
    }
    return render(request, 'core/services.html', context)


@require_GET
def products(request):
    all_products = _get_catalog_products()
    requested_cat = request.GET.get('category', 'all').strip().lower()
    if requested_cat not in ('all', 'pet', 'hdpe', 'jar'):
        requested_cat = 'all'
    valid_subs = {s['id'] for s in PET_SUBCATEGORIES}
    requested_sub = request.GET.get('sub', 'all').strip().lower()
    if requested_sub not in valid_subs:
        requested_sub = 'all'
    elif requested_cat == 'all':
        requested_cat = 'pet'
    context = {
        'brand': BRAND_INFO,
        'products': all_products,
        'total_products_count': len(all_products),
        'initial_category': requested_cat,
        'pet_subcategories': PET_SUBCATEGORIES,
        'initial_subcategory': requested_sub,
    }
    return render(request, 'core/products.html', context)


@require_GET
def product_detail(request, product_id):
    all_products = _get_catalog_products()
    product = next((item for item in all_products if item['id'] == product_id), None)
    if product is None:
        raise Http404('Product not found.')

    related_products = [item for item in all_products if item['id'] != product_id][:4]
    context = {
        'brand': BRAND_INFO,
        'product': product,
        'related_products': related_products,
    }
    return render(request, 'core/product_detail.html', context)


@require_GET
def gallery(request):
    context = {
        'brand': BRAND_INFO,
        'gallery_items': GALLERY_ITEMS,
        'product_showcase': _get_catalog_products(),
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
