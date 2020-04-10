from rest_framework import viewsets, permissions
from rest_framework.response import Response
from django.http import Http404

from .models import Skill
from .serializers import SkillSerializer


# Skill Viewset


class SkillViewSet(viewsets.ModelViewSet):
    permission_classes = [
        permissions.AllowAny,
    ]
    serializer_class = SkillSerializer

    def get_queryset(self):
        return Skill.objects.all()

    def perform_create(self, serializer):
        serializer.save(owner=self.request.user)

    def retrieve(self, request, pk=None):
        try:
            skill = Skill.objects.get(pk=pk)
        except Skill.DoesNotExist:
            raise Http404("No Skill matches the given query.")
        except ValueError:
            try:
                skill = Skill.objects.get(skill_id=pk)
            except Skill.DoesNotExist:
                raise Http404("No Skill matches the given query.")

        serializer = SkillSerializer(skill)
        return Response(serializer.data)
