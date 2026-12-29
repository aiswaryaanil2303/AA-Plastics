"""URL configuration for A.A. Plastics."""
import os
from django.conf import settings
from django.contrib import admin
from django.contrib.staticfiles.views import serve as staticfiles_serve
from django.urls import include, path, re_path
from django.views.static import serve

urlpatterns = [
    path('admin/', admin.site.urls),
    path('', include('core.urls')),
    re_path(
        r'^static/admin/(?P<path>.*)$',
        lambda request, path: staticfiles_serve(request, f'admin/{path}', insecure=True),
    ),
]

if not os.environ.get('CLOUDINARY_URL'):
    urlpatterns += [
        re_path(r'^media/(?P<path>.*)$', serve, {'document_root': settings.MEDIA_ROOT}),
    ]
