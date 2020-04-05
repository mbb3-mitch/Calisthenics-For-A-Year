"""
Local Django settings template.

Usage:
    1. Copy ``local_settings.template.py`` to ``local_settings.py``.
    2. Modify ``local_settings.py`` according to your needs.

Note that settings from ``local_settings.py``
will override any existing Django settings.
"""

SECRET_KEY = ''

ALLOWED_HOSTS = []

DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.postgresql_psycopg2',
        'HOST': '',
        'PORT': '',
        'NAME': '',
        'USER': '',
        'PASSWORD': ''
    }
}

MIDDLEWARE.append('myapp.middleware.dev_cors_middleware')
