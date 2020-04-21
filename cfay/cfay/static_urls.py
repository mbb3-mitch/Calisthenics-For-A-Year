from django.conf import settings
from django.conf.urls.static import static

urlpatterns = [] + static(settings.FRONTEND_STATIC_URL, document_root=settings.FRONTEND_STATIC_DIR) \
              + static(settings.PUBLIC_URL, document_root=settings.BUILD_DIR) \
              + static(settings.STATIC_URL, document_root=settings.STATIC_ROOT)
