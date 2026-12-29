from django.contrib import admin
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


@admin.register(SiteSettings)
class SiteSettingsAdmin(admin.ModelAdmin):
    fieldsets = (
        ('Brand & Contact', {
            'fields': (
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
            ),
        }),
        ('Home Hero & About', {
            'fields': (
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
            ),
        }),
        ('Home Section Headers', {
            'fields': (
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
            ),
        }),
        ('About Page', {
            'fields': (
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
            ),
        }),
        ('Services Page', {
            'fields': (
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
            ),
        }),
        ('Products Page', {
            'fields': (
                'products_hero_title',
                'products_hero_subtitle',
                'products_hero_image',
                'products_catalog_kicker',
                'products_catalog_title',
                'products_cta_kicker',
                'products_cta_title',
                'products_cta_subtitle',
            ),
        }),
        ('Gallery Page', {
            'fields': (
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
            ),
        }),
    )

    def has_add_permission(self, request):
        return not SiteSettings.objects.exists()


@admin.register(PetSubcategory)
class PetSubcategoryAdmin(admin.ModelAdmin):
    list_display = ('label', 'slug', 'display_order', 'is_active')
    list_editable = ('display_order', 'is_active')
    prepopulated_fields = {'slug': ('label',)}


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ('name', 'category', 'capacities', 'neck_finish', 'is_active', 'display_order')
    list_filter = ('category', 'is_active', 'subcategories')
    list_editable = ('is_active', 'display_order')
    search_fields = ('name', 'slug', 'summary', 'resin_grade')
    prepopulated_fields = {'slug': ('name',)}
    filter_horizontal = ('subcategories',)
    ordering = ('display_order', 'name')


@admin.register(ProductCategoryCard)
class ProductCategoryCardAdmin(admin.ModelAdmin):
    list_display = ('number', 'title', 'category_key', 'display_order', 'is_active')
    list_editable = ('display_order', 'is_active')


@admin.register(MetricItem)
class MetricItemAdmin(admin.ModelAdmin):
    list_display = ('page', 'value', 'label', 'display_order', 'is_active')
    list_filter = ('page', 'is_active')
    list_editable = ('display_order', 'is_active')


@admin.register(WhyChooseItem)
class WhyChooseItemAdmin(admin.ModelAdmin):
    list_display = ('number', 'title', 'kicker', 'display_order', 'is_active')
    list_editable = ('display_order', 'is_active')


@admin.register(ServiceItem)
class ServiceItemAdmin(admin.ModelAdmin):
    list_display = ('number', 'title', 'inquiry_topic', 'display_order', 'is_active')
    list_editable = ('display_order', 'is_active')


@admin.register(GalleryItem)
class GalleryItemAdmin(admin.ModelAdmin):
    list_display = ('title', 'caption', 'display_order', 'is_active')
    list_editable = ('display_order', 'is_active')


@admin.register(Testimonial)
class TestimonialAdmin(admin.ModelAdmin):
    list_display = ('name', 'role', 'company', 'display_order', 'is_active')
    list_editable = ('display_order', 'is_active')


@admin.register(AboutJourneyStep)
class AboutJourneyStepAdmin(admin.ModelAdmin):
    list_display = ('number', 'title', 'display_order', 'is_active')
    list_editable = ('display_order', 'is_active')


@admin.register(QualityPillar)
class QualityPillarAdmin(admin.ModelAdmin):
    list_display = ('number', 'title', 'kicker', 'display_order', 'is_active')
    list_editable = ('display_order', 'is_active')


@admin.register(ServiceGuarantee)
class ServiceGuaranteeAdmin(admin.ModelAdmin):
    list_display = ('number', 'title', 'display_order', 'is_active')
    list_editable = ('display_order', 'is_active')


@admin.register(QuoteInquiry)
class QuoteInquiryAdmin(admin.ModelAdmin):
    list_display = ('name', 'phone', 'email', 'company_volume', 'status', 'created_at')
    list_filter = ('status', 'created_at')
    list_editable = ('status',)
    search_fields = ('name', 'phone', 'email', 'company_volume')
    readonly_fields = ('created_at',)


admin.site.site_header = 'A.A. Plastics Administration'
admin.site.site_title = 'A.A. Plastics Admin'
admin.site.index_title = 'Site Database, Catalog & User Management'
