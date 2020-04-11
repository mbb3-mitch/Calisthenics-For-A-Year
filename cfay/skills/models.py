import django.contrib.auth
from django.contrib.auth.models import User
from django.contrib.postgres.fields import ArrayField
from django.db import models


def get_sentinel_user():
    return django.contrib.auth.get_user_model().objects.get_or_create(username='deleted')[0]


class Skill(models.Model):
    skill_id = models.CharField(max_length=100, unique=True)
    name = models.CharField(max_length=100, blank=True)
    difficulty = models.CharField(max_length=100, blank=True)
    category = models.CharField(max_length=100, blank=True)
    description = models.CharField(max_length=500, blank=True)
    video_url = models.CharField(max_length=100, blank=True)
    muscles_used = ArrayField(models.CharField(max_length=100, blank=True), blank=True)
    related_injuries = ArrayField(models.CharField(max_length=100, blank=True), blank=True)
    other_names = ArrayField(models.CharField(max_length=100, blank=True), blank=True)
    owner = models.ForeignKey(
        User, related_name="skills", on_delete=models.SET(get_sentinel_user), null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name

