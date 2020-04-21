from rest_framework import routers
from .api import SkillViewSet

router = routers.SimpleRouter()
router.register('api/skills', SkillViewSet, 'skills')

urlpatterns = router.urls