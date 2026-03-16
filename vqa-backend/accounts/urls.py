"""
인증 관련 URL 라우팅
"""
from django.urls import path
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from .views import register, me

urlpatterns = [
    path("register/", register, name="register"),       # POST: 회원가입
    path("login/", TokenObtainPairView.as_view(), name="login"),  # POST: 로그인 (JWT 발급)
    path("refresh/", TokenRefreshView.as_view(), name="refresh"), # POST: 토큰 갱신
    path("me/", me, name="me"),                         # GET: 현재 사용자 정보
]
