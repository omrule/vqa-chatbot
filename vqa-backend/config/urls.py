"""
URL 라우팅 설정
모든 API 엔드포인트를 정의합니다.
"""
from django.contrib import admin
from django.urls import path, include
from django.http import JsonResponse
from django.conf import settings
from django.conf.urls.static import static


def health(request):
    """서버 상태 확인용 헬스체크 엔드포인트"""
    return JsonResponse({"ok": True})


urlpatterns = [
    # Django 관리자
    path("admin/", admin.site.urls),
    
    # 헬스체크
    path("api/health/", health),
    
    # 인증 API (로그인, 회원가입, 토큰 갱신)
    path("api/auth/", include("accounts.urls")),
    
    # 채팅 API (CRUD, 메시지)
    path("api/chats/", include("chats.urls")),
    
    # DRF 브라우저 인증 (개발용)
    path("api-auth/", include("rest_framework.urls")),
]

# 개발 환경에서 미디어 파일 서빙
urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
