from django.urls import include, path
from . import views

app_name = 'core'

urlpatterns = [
    path('', views.home, name='home'),
    path('about/', views.about, name='about'),
    path('about.html', views.about, name='about_html'),
    path('services/', views.services, name='services'),
    path('services.html', views.services, name='services_html'),
    path('products/', views.products, name='products'),
    path('products.html', views.products, name='products_html'),
    path('products/<str:product_id>/', views.product_detail, name='product_detail'),
    path('gallery/', views.gallery, name='gallery'),
    path('gallery.html', views.gallery, name='gallery_html'),
    path('api/quote/', views.submit_quote, name='submit_quote'),
    path('dashboard/', include('core.dashboard_urls')),
]
