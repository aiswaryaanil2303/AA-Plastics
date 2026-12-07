"""ASGI config for aaplastics_site project."""
import os
from django.core.asgi import get_asgi_application

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'aaplastics_site.settings')
application = get_asgi_application()
