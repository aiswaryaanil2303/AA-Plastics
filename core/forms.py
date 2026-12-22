from django import forms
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
)

INPUT_CLS = (
    'w-full rounded-xl border border-pgp-border bg-white px-3.5 py-2.5 text-sm text-pgp-ink '
    'placeholder:text-pgp-muted/60 focus:border-pgp-orange focus:outline-none focus:ring-1 focus:ring-pgp-orange'
)
TEXTAREA_CLS = INPUT_CLS + ' min-h-[96px]'
FILE_CLS = (
    'block w-full text-xs font-mono text-pgp-muted file:mr-3 file:py-2 file:px-4 file:rounded-full '
    'file:border-0 file:text-xs file:font-semibold file:bg-pgp-dark file:text-white '
    'hover:file:bg-pgp-orange cursor-pointer'
)
CHECKBOX_CLS = 'w-4 h-4 accent-[#9C2327] rounded border-pgp-border cursor-pointer'


class StyledModelForm(forms.ModelForm):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        for field in self.fields.values():
            w = field.widget
            if isinstance(w, (forms.CheckboxInput,)):
                w.attrs.setdefault('class', CHECKBOX_CLS)
            elif isinstance(w, (forms.CheckboxSelectMultiple,)):
                w.attrs.setdefault('class', 'space-y-1.5 text-sm text-pgp-ink')
            elif isinstance(w, (forms.ClearableFileInput, forms.FileInput)):
                w.attrs.setdefault('class', FILE_CLS)
            elif isinstance(w, forms.Textarea):
                w.attrs.setdefault('class', TEXTAREA_CLS)
                w.attrs.setdefault('rows', 3)
            else:
                w.attrs.setdefault('class', INPUT_CLS)


class ProductForm(StyledModelForm):
    display_order = forms.IntegerField(required=False, initial=0, min_value=0)

    class Meta:
        model = Product
        fields = [
            'name',
            'slug',
            'category',
            'subcategories',
            'image',
            'summary',
            'capacities',
            'neck_finish',
            'resin_grade',
            'lead_time',
            'display_order',
            'is_active',
        ]
        widgets = {
            'subcategories': forms.CheckboxSelectMultiple(),
        }
        help_texts = {
            'slug': 'Leave blank to auto-generate from bottle name.',
            'subcategories': 'Used when category is PET Bottle.',
        }

    def clean_display_order(self):
        val = self.cleaned_data.get('display_order')
        return 0 if val is None else val


class PetSubcategoryForm(StyledModelForm):
    class Meta:
        model = PetSubcategory
        fields = ['label', 'slug', 'display_order', 'is_active']


class SiteBrandForm(StyledModelForm):
    class Meta:
        model = SiteSettings
        fields = [
            'brand_name',
            'tagline',
            'established',
            'est_badge',
            'brand_logo',
            'phone',
            'whatsapp_number',
            'email',
            'address',
            'designed_by',
        ]


class HomePageSettingsForm(StyledModelForm):
    class Meta:
        model = SiteSettings
        fields = [
            'home_hero_title',
            'home_hero_video',
            'home_hero_poster',
            'home_about_kicker',
            'home_about_title',
            'home_about_p1',
            'home_about_p2',
            'home_about_stat1_value',
            'home_about_stat1_label',
            'home_about_stat2_value',
            'home_about_stat2_label',
            'home_about_video',
            'home_about_video_poster',
            'home_about_video_kicker',
            'home_about_video_title',
            'home_why_kicker',
            'home_why_title',
            'home_why_subtitle',
            'home_services_kicker',
            'home_services_title',
            'home_services_subtitle',
            'home_categories_kicker',
            'home_categories_title',
            'home_gallery_kicker',
            'home_gallery_title',
            'home_gallery_subtitle',
            'home_testimonials_kicker',
            'home_testimonials_title',
            'home_testimonials_subtitle',
            'home_contact_kicker',
            'home_contact_title',
            'home_contact_subtitle',
            'phone',
            'whatsapp_number',
            'email',
            'address',
        ]


class AboutPageSettingsForm(StyledModelForm):
    class Meta:
        model = SiteSettings
        fields = [
            'about_hero_kicker',
            'about_hero_title',
            'about_hero_subtitle',
            'about_hero_image',
            'about_story_kicker',
            'about_story_title',
            'about_story_p1',
            'about_story_p2',
            'about_story_pillar1',
            'about_story_pillar2',
            'about_story_pillar3',
            'about_story_quote',
            'about_story_image',
            'about_vision_kicker',
            'about_vision_title',
            'about_vision_subtitle',
            'about_vision_heading',
            'about_vision_text',
            'about_mission_heading',
            'about_mission_text',
            'about_journey_kicker',
            'about_journey_title',
            'about_journey_subtitle',
            'about_quality_kicker',
            'about_quality_title',
            'about_quality_subtitle',
            'about_cta_kicker',
            'about_cta_title',
            'about_cta_subtitle',
        ]


class ServicesPageSettingsForm(StyledModelForm):
    class Meta:
        model = SiteSettings
        fields = [
            'services_hero_kicker',
            'services_hero_title',
            'services_hero_subtitle',
            'services_hero_image',
            'services_offer_kicker',
            'services_offer_title',
            'services_offer_subtitle',
            'services_cta_kicker',
            'services_cta_title',
            'services_cta_subtitle',
        ]


class ProductsPageSettingsForm(StyledModelForm):
    class Meta:
        model = SiteSettings
        fields = [
            'products_hero_title',
            'products_hero_subtitle',
            'products_hero_image',
            'products_catalog_kicker',
            'products_catalog_title',
            'products_cta_kicker',
            'products_cta_title',
            'products_cta_subtitle',
        ]


class GalleryPageSettingsForm(StyledModelForm):
    class Meta:
        model = SiteSettings
        fields = [
            'gallery_hero_kicker',
            'gallery_hero_title',
            'gallery_hero_subtitle',
            'gallery_hero_image',
            'gallery_floor_kicker',
            'gallery_floor_title',
            'gallery_floor_subtitle',
            'gallery_showcase_kicker',
            'gallery_showcase_title',
            'gallery_cta_kicker',
            'gallery_cta_title',
            'gallery_cta_subtitle',
        ]


class ProductCategoryCardForm(StyledModelForm):
    class Meta:
        model = ProductCategoryCard
        fields = ['category_key', 'number', 'title', 'subtitle', 'description', 'image', 'alt', 'display_order', 'is_active']


class MetricItemForm(StyledModelForm):
    class Meta:
        model = MetricItem
        fields = ['page', 'value', 'label', 'display_order', 'is_active']


class WhyChooseItemForm(StyledModelForm):
    class Meta:
        model = WhyChooseItem
        fields = ['number', 'kicker', 'title', 'description', 'display_order', 'is_active']


class ServiceItemForm(StyledModelForm):
    class Meta:
        model = ServiceItem
        fields = ['number', 'title', 'short_description', 'full_description', 'inquiry_topic', 'image', 'alt', 'display_order', 'is_active']


class GalleryItemForm(StyledModelForm):
    class Meta:
        model = GalleryItem
        fields = ['title', 'caption', 'image', 'alt', 'display_order', 'is_active']


class TestimonialForm(StyledModelForm):
    class Meta:
        model = Testimonial
        fields = ['name', 'role', 'company', 'quote', 'display_order', 'is_active']


class AboutJourneyStepForm(StyledModelForm):
    class Meta:
        model = AboutJourneyStep
        fields = ['number', 'title', 'description', 'display_order', 'is_active']


class QualityPillarForm(StyledModelForm):
    class Meta:
        model = QualityPillar
        fields = ['number', 'kicker', 'title', 'description', 'image', 'alt', 'display_order', 'is_active']


class ServiceGuaranteeForm(StyledModelForm):
    class Meta:
        model = ServiceGuarantee
        fields = ['number', 'title', 'description', 'display_order', 'is_active']
