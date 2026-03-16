"""
채팅 관련 URL 라우팅
"""
from django.urls import path
from .views import ChatListCreateView, ChatDetailView, MessageListCreateView

urlpatterns = [
    # 채팅방 목록/생성
    path("", ChatListCreateView.as_view(), name="chat-list"),
    
    # 채팅방 상세/수정/삭제
    path("<int:pk>/", ChatDetailView.as_view(), name="chat-detail"),
    
    # 메시지 목록/생성
    path("<int:chat_id>/messages/", MessageListCreateView.as_view(), name="message-list"),
]
