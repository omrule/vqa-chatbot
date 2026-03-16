"""
회원가입 및 사용자 정보 API 뷰
"""
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework.response import Response
from .serializers import RegisterSerializer


@api_view(["POST"])
@permission_classes([AllowAny])
def register(request):
    """
    회원가입 API
    
    Request Body:
        - username: 아이디
        - password: 비밀번호
        - nickname: 닉네임 (선택)
    
    Returns:
        생성된 사용자 정보 (id, username, nickname)
    """
    serializer = RegisterSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    user = serializer.save()
    return Response({
        "id": user.id,
        "username": user.username,
        "nickname": user.nickname
    })


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def me(request):
    """
    현재 로그인된 사용자 정보 조회 API
    
    Headers:
        Authorization: Bearer <access_token>
    
    Returns:
        사용자 정보 (id, username, nickname)
    """
    user = request.user
    return Response({
        "id": user.id,
        "username": user.username,
        "nickname": getattr(user, "nickname", "")
    })
