from django.db import models
from django.templatetags.static import static
from django.utils.text import slugify


def _resolve_media(file_field, static_path: str, version: str = '') -> str:
    """Return uploaded media URL when present, otherwise fall back to static asset."""
    if file_field:
        try:
            return file_field.url
        except ValueError:
            pass
    if static_path:
        url = static(static_path)
        return f'{url}?v={version}' if version else url
    return ''


class SiteSettings(models.Model):
    """Singleton configuration holding brand, contact, hero media, and page section copy."""

    # Global brand & contact info
    brand_name = models.CharField(max_length=120, default='A.A. Plastics')
    tagline = models.CharField(
        max_length=255,
        default='Delivering quality products and services with excellence and innovation.',
    )
    established = models.CharField(max_length=60, default='Since 2005')
    est_badge = models.CharField(max_length=40, default='Est. 2005')
    phone = models.CharField(max_length=40, default='+91 8111863109')
    whatsapp_number = models.CharField(
        max_length=30,
        default='918111863109',
        help_text='Digits with country code, e.g. 918111863109',
    )
    email = models.EmailField(default='info@aaplastics.com')
    address = models.TextField(
        default='A.A PLASTICS, PIPELINE ROAD, AVANAVANCHERY P.O, ATTINGAL, TRIVANDRUM, KERALA PIN: 695101',
    )
    designed_by = models.CharField(
        max_length=160,
        default='Designed by InspireZest Technologies Pvt Ltd',
    )
    brand_logo = models.ImageField(upload_to='site/', blank=True, null=True)

    # Home Page Hero & About
    home_hero_title = models.TextField(default='Fired by Imagination,\nMolded to Perfection')
    home_hero_video = models.FileField(upload_to='videos/', blank=True, null=True)
    home_hero_poster = models.ImageField(upload_to='hero/', blank=True, null=True)

    home_about_kicker = models.CharField(max_length=120, default='About A.A. Plastics')
    home_about_title = models.CharField(max_length=200, default='Two Decades of Excellence')
    home_about_p1 = models.TextField(
        default='Established in 2005, A.A. Plastics has been a trusted name in the plastic manufacturing industry for nearly two decades, delivering exceptional quality and innovative solutions to businesses worldwide.',
    )
    home_about_p2 = models.TextField(
        default="Our growth has been nothing short of phenomenal, driven by our commitment to precision engineering, consistent quality standards, and customer satisfaction. We've built lasting partnerships with leading brands across industries.",
    )
    home_about_stat1_value = models.CharField(max_length=40, default='15+')
    home_about_stat1_label = models.CharField(max_length=80, default='Years of Excellence')
    home_about_stat2_value = models.CharField(max_length=40, default='500+')
    home_about_stat2_label = models.CharField(max_length=80, default='Global Clients')
    home_about_video = models.FileField(upload_to='videos/', blank=True, null=True)
    home_about_video_poster = models.ImageField(upload_to='hero/', blank=True, null=True)
    home_about_video_kicker = models.CharField(max_length=120, default='A.A. Plastics · Attingal')
    home_about_video_title = models.CharField(max_length=180, default='PET Bottles, HDPE Containers & Jars')

    # Home Section Headers
    home_why_kicker = models.CharField(max_length=120, default='Why Choose Us')
    home_why_title = models.CharField(max_length=180, default='Excellence in Every Detail')
    home_why_subtitle = models.TextField(
        default='We go beyond plastic manufacturing — we deliver innovation, reliability, and value that drives your business forward.',
    )

    home_services_kicker = models.CharField(max_length=120, default='Our Services')
    home_services_title = models.CharField(max_length=180, default='What We Offer')
    home_services_subtitle = models.TextField(
        default='Delivering innovation in plastic manufacturing with precision, speed, and reliability for businesses of all sizes.',
    )

    home_categories_kicker = models.CharField(max_length=120, default='PRODUCT RANGE')
    home_categories_title = models.CharField(max_length=180, default='Explore Our Categories')

    home_gallery_kicker = models.CharField(max_length=120, default='Facility & Tooling Gallery')
    home_gallery_title = models.CharField(max_length=180, default='Inside A.A. Plastics')
    home_gallery_subtitle = models.TextField(
        default='A closer look at our stretch blow-molding bays, CNC cavity tooling, and inline quality testing in Attingal.',
    )

    home_testimonials_kicker = models.CharField(max_length=120, default='Client Stories')
    home_testimonials_title = models.CharField(max_length=180, default='What Our Clients Say')
    home_testimonials_subtitle = models.TextField(
        default='Discover why leading brands trust A.A. Plastics for their better packing solutions.',
    )

    home_contact_kicker = models.CharField(max_length=120, default='Ready to Get Started?')
    home_contact_title = models.CharField(max_length=200, default="Let's Create Something Amazing Together")
    home_contact_subtitle = models.TextField(
        default='Transform your packaging vision into reality with our precision engineering, expert consultation, and dedicated service. Join hundreds of satisfied clients who trust A.A. Plastics.',
    )

    # About Page
    about_hero_kicker = models.CharField(max_length=120, default='A.A. Plastics Factory')
    about_hero_title = models.CharField(max_length=160, default='About Us')
    about_hero_subtitle = models.CharField(
        max_length=240,
        default='A.A. Plastics — Crafted for Brands. Trusted for Quality.',
    )
    about_hero_image = models.ImageField(upload_to='hero/', blank=True, null=True)

    about_story_kicker = models.CharField(max_length=120, default='A.A. Plastics Factory')
    about_story_title = models.CharField(max_length=200, default='Crafted for Brands.\nTrusted for Quality.')
    about_story_p1 = models.TextField(
        default='Established in 2005, A.A. Plastics has been a trusted name in the plastic manufacturing industry for nearly two decades. From day one, our journey has been marked by exceptional service, unwavering quality, and the incredible support of our valued customers — our extended brotherhood.',
    )
    about_story_p2 = models.TextField(
        default='Our growth has been nothing short of phenomenal. Like a silkworm transforming into a magnificent butterfly, we have evolved from a humble beginning into a prominent force in the industry. The golden key to our success lies in our commitment to flexibility in customization, consistency in quality, and on-time delivery — every time.',
    )
    about_story_pillar1 = models.CharField(max_length=120, default='Flexibility in Customization')
    about_story_pillar2 = models.CharField(max_length=120, default='Consistency in Quality')
    about_story_pillar3 = models.CharField(max_length=120, default='On-Time Delivery — Every Time')
    about_story_quote = models.CharField(
        max_length=220,
        default='A.A. Plastics — Crafted for Brands. Trusted for Quality.',
    )
    about_story_image = models.ImageField(upload_to='about/', blank=True, null=True)

    about_vision_kicker = models.CharField(max_length=120, default='Purpose & Direction')
    about_vision_title = models.CharField(max_length=180, default='Our Vision & Mission')
    about_vision_subtitle = models.TextField(
        default='Guided by innovation, state-of-the-art technology, and customer-first values since 2005.',
    )
    about_vision_heading = models.CharField(max_length=120, default='Our Vision')
    about_vision_text = models.TextField(
        default='To be the most innovative and trusted plastic manufacturing brand in India, delivering premium-quality solutions that meet evolving market needs and exceed customer expectations.',
    )
    about_mission_heading = models.CharField(max_length=120, default='Our Mission')
    about_mission_text = models.TextField(
        default='To empower brands with customized, virgin food-grade, and high-quality better packing solutions, driven by innovation, state-of-the-art technology, and customer-first values.',
    )

    about_journey_kicker = models.CharField(max_length=120, default='Milestones')
    about_journey_title = models.CharField(max_length=180, default='Our Journey')
    about_journey_subtitle = models.TextField(
        default='From humble beginnings to industry leadership — we’ve come a long way.',
    )

    about_quality_kicker = models.CharField(max_length=120, default='Quality & Precision')
    about_quality_title = models.CharField(max_length=180, default='Our Quality Promise')
    about_quality_subtitle = models.TextField(
        default='At A.A. Plastics, every bottle and jar is backed by 100% virgin food-grade resins and disciplined production standards.',
    )

    about_cta_kicker = models.CharField(max_length=120, default='Partner With Us')
    about_cta_title = models.CharField(
        max_length=220,
        default='Ready to craft packaging that elevates your brand?',
    )
    about_cta_subtitle = models.TextField(
        default='Connect with our Attingal manufacturing desk for custom molds, PET & HDPE samples, and bulk dispatch schedules.',
    )

    # Services Page
    services_hero_kicker = models.CharField(max_length=120, default='Premium Manufacturing Solutions')
    services_hero_title = models.CharField(max_length=160, default='Our Services')
    services_hero_subtitle = models.TextField(
        default='Discover our comprehensive range of cutting-edge plastic manufacturing services designed to elevate your brand and bring your vision to life with precision and quality.',
    )
    services_hero_image = models.ImageField(upload_to='hero/', blank=True, null=True)
    services_offer_kicker = models.CharField(max_length=120, default='Our Services')
    services_offer_title = models.CharField(max_length=180, default='What We Offer')
    services_offer_subtitle = models.TextField(
        default='Discover our comprehensive range of better packing solutions designed to meet your specific industry needs.',
    )
    services_cta_kicker = models.CharField(max_length=120, default='Start Your Project')
    services_cta_title = models.CharField(max_length=200, default='Let’s Build Something Great Together')
    services_cta_subtitle = models.TextField(
        default="Whether you're looking for custom packaging, bulk orders, or product innovation — we're ready to help with expert support and premium quality.",
    )

    # Products Page
    products_hero_title = models.CharField(max_length=160, default='Our Signature Bottles')
    products_hero_subtitle = models.TextField(
        default='Precision-molded PET and HDPE bottles crafted for beverages, edible oils, home care, cosmetics, and custom brand packaging.',
    )
    products_hero_image = models.ImageField(upload_to='hero/', blank=True, null=True)
    products_catalog_kicker = models.CharField(max_length=120, default='Official Catalog')
    products_catalog_title = models.CharField(max_length=180, default='Explore All Products')
    products_cta_kicker = models.CharField(max_length=120, default='Custom Tooling & Bulk Orders')
    products_cta_title = models.CharField(
        max_length=220,
        default='Need custom bottle weights, colour tints, or brand embossing?',
    )
    products_cta_subtitle = models.TextField(
        default='Our Attingal manufacturing facility supports custom blow molds, resin grade matching, and scheduled bulk deliveries across India.',
    )

    # Gallery Page
    gallery_hero_kicker = models.CharField(max_length=120, default='Facility & Tooling Gallery')
    gallery_hero_title = models.CharField(max_length=160, default='Inside A.A. Plastics')
    gallery_hero_subtitle = models.TextField(
        default='A closer look at our stretch blow-molding bays, CNC mirror-finish cavity tooling, inline quality testing, and molded packaging lineup in Attingal, Kerala.',
    )
    gallery_hero_image = models.ImageField(upload_to='hero/', blank=True, null=True)
    gallery_floor_kicker = models.CharField(max_length=120, default='01 · Production Floor & Tooling')
    gallery_floor_title = models.CharField(max_length=180, default='Machinery, Tooling & Quality Lab')
    gallery_floor_subtitle = models.TextField(
        default='Click any photograph to open the full-screen preview and step through our facility.',
    )
    gallery_showcase_kicker = models.CharField(max_length=120, default='02 · Molded Product Showcase')
    gallery_showcase_title = models.CharField(max_length=180, default='Bottles & Jars From Our Molds')
    gallery_cta_kicker = models.CharField(max_length=120, default='Attingal, Trivandrum · Kerala')
    gallery_cta_title = models.CharField(
        max_length=220,
        default='Want to inspect samples or discuss custom mold tooling?',
    )
    gallery_cta_subtitle = models.TextField(
        default='Reach out to our team for sample dispatches, resin specifications, and scheduled production runs.',
    )

    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = 'Site & Page Settings'
        verbose_name_plural = 'Site & Page Settings'

    def __str__(self) -> str:
        return f'{self.brand_name} — Site & Page Settings'

    @classmethod
    def load(cls):
        obj, _ = cls.objects.get_or_create(pk=1)
        return obj

    @property
    def phone_href(self) -> str:
        digits = ''.join(ch for ch in self.phone if ch.isdigit() or ch == '+')
        return digits or '+918111863109'

    @property
    def resolved_logo(self) -> str:
        return _resolve_media(self.brand_logo, 'assets/aa-plastics-logo.png')

    @property
    def resolved_home_hero_video(self) -> str:
        return _resolve_media(self.home_hero_video, 'assets/hero_home_bg.mp4')

    @property
    def resolved_home_hero_poster(self) -> str:
        return _resolve_media(self.home_hero_poster, 'images/plastic_blow_molding_line_1796464280044.jpg')

    @property
    def resolved_home_about_video(self) -> str:
        return _resolve_media(self.home_about_video, 'assets/about_showcase_video.mp4')

    @property
    def resolved_home_about_video_poster(self) -> str:
        return _resolve_media(
            self.home_about_video_poster,
            'images/plastic_blow_molding_line_1796464280044.jpg',
        )

    @property
    def resolved_about_hero_image(self) -> str:
        return _resolve_media(self.about_hero_image, 'images/plastic_blow_molding_line_1796464280044.jpg')

    @property
    def resolved_about_story_image(self) -> str:
        return _resolve_media(self.about_story_image, 'images/pet_bottle_conveyor_dark_1796464279557.jpg')

    @property
    def resolved_services_hero_image(self) -> str:
        return _resolve_media(self.services_hero_image, 'images/plastic_mold_tooling_macro_1796464280508.jpg')

    @property
    def resolved_products_hero_image(self) -> str:
        return _resolve_media(self.products_hero_image, 'images/products_signature_hero_bottles.jpg')

    @property
    def resolved_gallery_hero_image(self) -> str:
        return _resolve_media(self.gallery_hero_image, 'images/bulk_bottle_dispatch_bay_1796619417504.jpg')


class PetSubcategory(models.Model):
    slug = models.SlugField(max_length=80, unique=True)
    label = models.CharField(max_length=120)
    display_order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ['display_order', 'label']
        verbose_name = 'PET Sub-Category'
        verbose_name_plural = 'PET Sub-Categories'

    def __str__(self) -> str:
        return self.label

    @property
    def id_key(self) -> str:
        return self.slug


class Product(models.Model):
    CATEGORY_CHOICES = [
        ('pet', 'PET Bottle'),
        ('hdpe', 'HDPE Bottle'),
        ('jar', 'PET Jar'),
    ]

    name = models.CharField(max_length=160)
    slug = models.SlugField(max_length=160, unique=True, blank=True)
    category = models.CharField(max_length=10, choices=CATEGORY_CHOICES, default='pet')
    subcategories = models.ManyToManyField(PetSubcategory, blank=True, related_name='products')
    image = models.ImageField(upload_to='products/', blank=True, null=True)
    static_fallback = models.CharField(max_length=255, blank=True)
    summary = models.TextField(blank=True)
    capacities = models.CharField(max_length=160, blank=True, help_text='e.g. 250 ml, 500 ml, 1 L')
    neck_finish = models.CharField(max_length=120, blank=True, help_text='e.g. 28 mm PCO 1881')
    resin_grade = models.CharField(max_length=160, blank=True, help_text='e.g. Food-Grade Virgin PET')
    lead_time = models.CharField(max_length=120, blank=True, help_text='e.g. 5–7 Business Days')
    is_active = models.BooleanField(default=True)
    display_order = models.PositiveIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['display_order', 'name']

    def save(self, *args, **kwargs):
        if not self.slug:
            base = slugify(self.name) or 'bottle'
            candidate = base[:150]
            counter = 2
            while Product.objects.filter(slug=candidate).exclude(pk=self.pk).exists():
                candidate = f'{base[:140]}-{counter}'
                counter += 1
            self.slug = candidate
        super().save(*args, **kwargs)

    def __str__(self) -> str:
        return f'{self.name} ({self.get_category_display()})'

    @property
    def url_id(self) -> str:
        return self.slug or f'db-{self.pk}'

    @property
    def category_label(self) -> str:
        return self.get_category_display()

    @property
    def resolved_img(self) -> str:
        fallback = self.static_fallback or 'images/pet_bottle_conveyor_dark_1796464279557.jpg'
        return _resolve_media(self.image, fallback, version='20261216')

    @property
    def subcategories_str(self) -> str:
        if self.category != 'pet':
            return ''
        return ' '.join(self.subcategories.values_list('slug', flat=True))


class ProductCategoryCard(models.Model):
    CATEGORY_KEYS = [
        ('pet', 'PET Bottles'),
        ('hdpe', 'HDPE Bottles'),
        ('jar', 'PET Jars'),
    ]

    category_key = models.CharField(max_length=20, choices=CATEGORY_KEYS, default='pet')
    number = models.CharField(max_length=20, default='01.')
    title = models.CharField(max_length=120)
    subtitle = models.CharField(max_length=160)
    description = models.TextField()
    image = models.ImageField(upload_to='categories/', blank=True, null=True)
    static_fallback = models.CharField(max_length=255, blank=True)
    alt = models.CharField(max_length=200, blank=True)
    display_order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ['display_order', 'number']
        verbose_name = 'Home Category Card'
        verbose_name_plural = 'Home Category Cards'

    def __str__(self) -> str:
        return f'{self.number} {self.title}'

    @property
    def resolved_img(self) -> str:
        fallback = self.static_fallback or 'assets/products/product-04-clear-ribbed-water.jpg'
        return _resolve_media(self.image, fallback, version='20261216')


class MetricItem(models.Model):
    PAGE_CHOICES = [
        ('home', 'Home Page KPI Strip'),
        ('services', 'Services Page KPI Strip'),
    ]

    page = models.CharField(max_length=20, choices=PAGE_CHOICES, default='home')
    value = models.CharField(max_length=40)
    label = models.CharField(max_length=120)
    display_order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ['page', 'display_order', 'id']

    def __str__(self) -> str:
        return f'[{self.page}] {self.value} — {self.label}'


class WhyChooseItem(models.Model):
    number = models.CharField(max_length=20, default='01.')
    kicker = models.CharField(max_length=120)
    title = models.CharField(max_length=120)
    description = models.TextField()
    display_order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ['display_order', 'number']
        verbose_name = 'Why Choose Us Card'
        verbose_name_plural = 'Why Choose Us Cards'

    def __str__(self) -> str:
        return f'{self.number} {self.title}'


class ServiceItem(models.Model):
    number = models.CharField(max_length=20, default='01.')
    title = models.CharField(max_length=160)
    short_description = models.TextField(help_text='Shown in the Home page accordion')
    full_description = models.TextField(blank=True, help_text='Shown on the Services page (falls back to short description)')
    inquiry_topic = models.CharField(max_length=160, blank=True)
    image = models.ImageField(upload_to='services/', blank=True, null=True)
    static_fallback = models.CharField(max_length=255, blank=True)
    alt = models.CharField(max_length=200, blank=True)
    display_order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ['display_order', 'number']

    def __str__(self) -> str:
        return f'{self.number} {self.title}'

    @property
    def resolved_img(self) -> str:
        fallback = self.static_fallback or 'images/plastic_mold_tooling_macro_1796464280508.jpg'
        return _resolve_media(self.image, fallback)

    @property
    def services_page_number(self) -> str:
        return self.number.rstrip('.')

    @property
    def services_page_description(self) -> str:
        return self.full_description or self.short_description


class GalleryItem(models.Model):
    title = models.CharField(max_length=160)
    caption = models.TextField()
    image = models.ImageField(upload_to='gallery/', blank=True, null=True)
    static_fallback = models.CharField(max_length=255, blank=True)
    alt = models.CharField(max_length=200, blank=True)
    display_order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ['display_order', 'id']
        verbose_name = 'Facility Gallery Photo'
        verbose_name_plural = 'Facility Gallery Photos'

    def __str__(self) -> str:
        return self.title

    @property
    def resolved_img(self) -> str:
        fallback = self.static_fallback or 'images/plastic_blow_molding_line_1796464280044.jpg'
        return _resolve_media(self.image, fallback)


class Testimonial(models.Model):
    name = models.CharField(max_length=120)
    role = models.CharField(max_length=120)
    company = models.CharField(max_length=160)
    quote = models.TextField()
    display_order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ['display_order', 'id']

    def __str__(self) -> str:
        return f'{self.name} ({self.company})'


class AboutJourneyStep(models.Model):
    number = models.CharField(max_length=20, default='01.')
    title = models.CharField(max_length=120)
    description = models.TextField()
    display_order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ['display_order', 'number']
        verbose_name = 'About Journey Milestone'
        verbose_name_plural = 'About Journey Milestones'

    def __str__(self) -> str:
        return f'{self.number} {self.title}'


class QualityPillar(models.Model):
    number = models.CharField(max_length=20, default='01.')
    kicker = models.CharField(max_length=120)
    title = models.CharField(max_length=160)
    description = models.TextField()
    image = models.ImageField(upload_to='about/', blank=True, null=True)
    static_fallback = models.CharField(max_length=255, blank=True)
    alt = models.CharField(max_length=200, blank=True)
    display_order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ['display_order', 'number']
        verbose_name = 'About Quality Pillar'
        verbose_name_plural = 'About Quality Pillars'

    def __str__(self) -> str:
        return f'{self.number} {self.title}'

    @property
    def resolved_img(self) -> str:
        fallback = self.static_fallback or 'images/sustainable_rpet_preforms_1796619417405.jpg'
        return _resolve_media(self.image, fallback)


class ServiceGuarantee(models.Model):
    number = models.CharField(max_length=20, default='01.')
    title = models.CharField(max_length=120)
    description = models.TextField()
    display_order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ['display_order', 'number']
        verbose_name = 'Services Guarantee Card'
        verbose_name_plural = 'Services Guarantee Cards'

    def __str__(self) -> str:
        return f'{self.number} {self.title}'


class QuoteInquiry(models.Model):
    STATUS_CHOICES = [
        ('new', 'New'),
        ('contacted', 'Contacted'),
        ('quoted', 'Quoted'),
        ('closed', 'Closed'),
    ]

    name = models.CharField(max_length=120)
    phone = models.CharField(max_length=40)
    email = models.EmailField(blank=True)
    company_volume = models.CharField(max_length=255, blank=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='new')
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']
        verbose_name_plural = 'Quote inquiries'

    def __str__(self) -> str:
        return f'{self.name} ({self.phone})'
