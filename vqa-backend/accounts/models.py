"""
사용자 모델 정의
Django 기본 User 모델을 확장하여 nickname 필드 추가
"""
from django.contrib.auth.models import AbstractUser
from django.db import models


class User(AbstractUser):
    """커스텀 유저 모델"""
    nickname = models.CharField(max_length=30, blank=True, help_text="사용자 닉네임")