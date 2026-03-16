"""
사용자 관련 Serializer
"""
from rest_framework import serializers
from django.contrib.auth import get_user_model

User = get_user_model()


class RegisterSerializer(serializers.ModelSerializer):
    """회원가입용 Serializer"""
    
    # 비밀번호는 응답에 포함하지 않음
    password = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ("username", "password", "nickname")

    def create(self, validated_data):
        """사용자 생성 시 비밀번호 해싱 처리"""
        user = User(
            username=validated_data["username"],
            nickname=validated_data.get("nickname", ""),
        )
        user.set_password(validated_data["password"])  # 비밀번호 해싱
        user.save()
        return user
