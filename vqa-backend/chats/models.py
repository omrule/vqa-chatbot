"""
채팅 및 메시지 모델 정의
"""
from django.db import models
from django.conf import settings


class Chat(models.Model):
    """
    채팅방 모델
    사용자별로 여러 개의 채팅방을 가질 수 있음
    """
    owner = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="chats",
        help_text="채팅방 소유자"
    )
    title = models.CharField(max_length=100, blank=True, default="", help_text="채팅방 제목")
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)  # 메시지 생성 시 자동 갱신

    class Meta:
        ordering = ["-updated_at"]  # 최근 업데이트순 정렬

    def __str__(self):
        return f"{self.id} - {self.title}"


class Message(models.Model):
    """
    메시지 모델
    user(사용자) 또는 assistant(AI) 역할로 구분
    """
    ROLE_CHOICES = [
        ("user", "User"),
        ("assistant", "Assistant"),
    ]
    
    MODEL_TYPE_CHOICES = [
        ("pretrained", "Pretrained (Gemini)"),
        ("finetuned", "Fine-tuned (BLIP)"),
    ]
    
    chat = models.ForeignKey(Chat, on_delete=models.CASCADE, related_name="messages")
    role = models.CharField(max_length=20, choices=ROLE_CHOICES, help_text="메시지 발신자 역할")
    content = models.TextField(blank=True, default="", help_text="메시지 내용")
    image = models.ImageField(
        upload_to="chat_images/",
        null=True,
        blank=True,
        help_text="VQA용 이미지 (선택)"
    )
    model_type = models.CharField(
        max_length=20,
        choices=MODEL_TYPE_CHOICES,
        null=True,
        blank=True,
        help_text="응답 생성에 사용된 모델 (assistant 메시지용)"
    )
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["created_at"]  # 시간순 정렬

    def __str__(self):
        return f"{self.id} ({self.role})"

