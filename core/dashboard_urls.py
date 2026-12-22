from django.urls import path
from . import dashboard_views as dv

urlpatterns = [
    path('login/', dv.dashboard_login, name='dashboard_login'),
    path('logout/', dv.dashboard_logout, name='dashboard_logout'),
    path('forgot-password/', dv.dashboard_forgot_password, name='dashboard_forgot_password'),
    path('reset/<uidb64>/<token>/', dv.dashboard_reset_confirm, name='dashboard_reset_confirm'),
    path('', dv.dashboard_overview, name='dashboard_overview'),
    path('products/', dv.dashboard_products, name='dashboard_products'),
    path('products/add/', dv.dashboard_product_edit, name='dashboard_product_add'),
    path('products/<int:pk>/edit/', dv.dashboard_product_edit, name='dashboard_product_edit'),
    path('products/<int:pk>/toggle/', dv.dashboard_product_toggle, name='dashboard_product_toggle'),
    path('products/<int:pk>/delete/', dv.dashboard_product_delete, name='dashboard_product_delete'),
    path('home/', dv.dashboard_home, name='dashboard_home'),
    path('about/', dv.dashboard_about, name='dashboard_about'),
    path('services/', dv.dashboard_services, name='dashboard_services'),
    path('gallery/', dv.dashboard_gallery, name='dashboard_gallery'),
    path('brand/', dv.dashboard_brand, name='dashboard_brand'),
    path('inquiries/', dv.dashboard_inquiries, name='dashboard_inquiries'),
    path('item/<str:kind>/add/', dv.dashboard_item_edit, name='dashboard_item_add'),
    path('item/<str:kind>/<int:pk>/edit/', dv.dashboard_item_edit, name='dashboard_item_edit'),
    path('item/<str:kind>/<int:pk>/delete/', dv.dashboard_item_delete, name='dashboard_item_delete'),
]
