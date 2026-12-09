from django.db import models


class Product(models.Model):
    CATEGORY_CHOICES = [
        ('pet', 'PET Bottle'),
        ('hdpe', 'HDPE Bottle'),
        ('jar', 'PET Jar'),
    ]

    name = models.CharField(max_length=160)
    category = models.CharField(max_length=10, choices=CATEGORY_CHOICES, default='pet')
    image = models.ImageField(upload_to='products/', blank=True, null=True)
    summary = models.TextField(blank=True)
    capacities = models.CharField(max_length=160, blank=True, help_text='e.g. 250 ml, 500 ml, 1 L')
    neck_finish = models.CharField(max_length=120, blank=True, help_text='e.g. 28 mm PCO 1881')
    resin_grade = models.CharField(max_length=160, blank=True, help_text='e.g. Food-Grade Virgin PET')
    lead_time = models.CharField(max_length=120, blank=True, help_text='e.g. 5-7 Business Days')
    is_active = models.BooleanField(default=True)
    display_order = models.PositiveIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['display_order', 'name']

    def __str__(self) -> str:
        return f'{self.name} ({self.get_category_display()})'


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
