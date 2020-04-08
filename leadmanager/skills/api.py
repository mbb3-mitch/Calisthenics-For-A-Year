from rest_framework import viewsets, permissions
from .models import Skill
from .serializers import SkillSerializer

# Skill Viewset


class SkillViewSet(viewsets.ModelViewSet):
    permission_classes = [
        permissions.IsAuthenticated,
    ]
    serializer_class = SkillSerializer

    def get_queryset(self):
        return self.request.user.skills.all()

    def perform_create(self, serializer):
        serializer.save(owner=self.request.user)
