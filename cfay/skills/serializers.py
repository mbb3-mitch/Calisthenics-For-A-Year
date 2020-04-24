from rest_framework import serializers
from .models import Skill


class SkillSerializer(serializers.ModelSerializer):
    skillID = serializers.CharField(source='skill_id')
    videoURL = serializers.CharField(source='video_url', required=False, allow_blank=True)
    musclesUsed = serializers.ListField(source='muscles_used', child=serializers.CharField())
    relatedInjuries = serializers.ListField(source='related_injuries', child=serializers.CharField())
    otherNames = serializers.ListField(source='other_names', child=serializers.CharField())
    createdAt = serializers.DateTimeField(source='created_at', read_only=True)

    class Meta:
        model = Skill
        fields = ('id',
                  'skillID',
                  'name',
                  'difficulty',
                  'category',
                  'description',
                  'videoURL',
                  'musclesUsed',
                  'relatedInjuries',
                  'otherNames',
                  'owner',
                  'createdAt'
                  )
