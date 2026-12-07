from django.contrib import admin
from .models import Product, QuoteInquiry


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ('name', 'category', 'capacities', 'neck_finish', 'is_active', 'display_order')
    list_filter = ('category', 'is_active')
    search_fields = ('name', 'summary', 'resin_grade')
    ordering = ('display_order', 'name')


@admin.register(QuoteInquiry)
class QuoteInquiryAdmin(admin.ModelAdmin):
    list_display = ('name', 'phone', 'email', 'company_volume', 'status', 'created_at')
    list_filter = ('status', 'created_at')
    search_fields = ('name', 'phone', 'email', 'company_volume')
    readonly_fields = ('created_at',)
