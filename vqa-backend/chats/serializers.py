"""
채팅 관련 Serializer
"""
from rest_framework import serializers
from django.conf import settings
from .models import Chat, Message


class MessageSerializer(serializers.ModelSerializer):
    """메시지 Serializer"""
    
    class Meta:
        model = Message
        fields = ["id", "chat", "role", "content", "image", "model_type", "created_at"]
        read_only_fields = ["id", "created_at", "chat"]
    
    def to_representation(self, instance):
        """응답 시 이미지 URL을 절대 경로로 변환"""
        data = super().to_representation(instance)
        if instance.image:
            request = self.context.get('request')
            if request:
                data['image'] = request.build_absolute_uri(instance.image.url)
            else:
                # request가 없으면 settings에서 BASE_URL 사용
                data['image'] = f"{settings.BACKEND_BASE_URL}{instance.image.url}"
        return data


class ChatSerializer(serializers.ModelSerializer):
    """채팅방 Serializer"""
    
    # 가장 최근 메시지 정보 포함
    last_message = serializers.SerializerMethodField()

    class Meta:
        model = Chat
        fields = ["id", "title", "created_at", "updated_at", "last_message"]
        read_only_fields = ["id", "created_at", "updated_at", "last_message"]

    def get_last_message(self, obj):
        """채팅방의 가장 최근 메시지 반환"""
        message = obj.messages.order_by("-created_at").first()
        if not message:
            return None
        return {
            "role": message.role,
            "content": message.content,
            "image": message.image.url if message.image else None,
            "created_at": message.created_at
        }

