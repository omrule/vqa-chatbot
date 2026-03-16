"""
채팅 API 뷰
채팅방 CRUD 및 메시지 관리
"""
from rest_framework import generics, permissions
from rest_framework.parsers import MultiPartParser, FormParser, JSONParser
from .models import Chat, Message
from .serializers import ChatSerializer, MessageSerializer
from llm.router import ask_vqa


class ChatListCreateView(generics.ListCreateAPIView):
    """
    채팅방 목록 조회 및 생성
    
    GET: 현재 사용자의 채팅방 목록 (최근 업데이트순)
    POST: 새 채팅방 생성
    """
    permission_classes = [permissions.IsAuthenticated]
    serializer_class = ChatSerializer

    def get_queryset(self):
        return Chat.objects.filter(owner=self.request.user)

    def perform_create(self, serializer):
        serializer.save(owner=self.request.user)


class ChatDetailView(generics.RetrieveUpdateDestroyAPIView):
    """
    채팅방 상세 조회, 수정, 삭제
    
    GET: 채팅방 상세 정보
    PATCH: 채팅방 제목 수정
    DELETE: 채팅방 삭제
    """
    permission_classes = [permissions.IsAuthenticated]
    serializer_class = ChatSerializer

    def get_queryset(self):
        return Chat.objects.filter(owner=self.request.user)


class MessageListCreateView(generics.ListCreateAPIView):
    """
    메시지 목록 조회 및 생성
    
    GET: 해당 채팅방의 메시지 목록 (시간순)
    POST: 새 메시지 생성 → VQA 모델이 자동으로 응답 생성
    
    Request Body (POST):
        - role: "user"
        - content: 질문 텍스트
        - image: 이미지 파일 (선택)
        - model_type: "pretrained" | "finetuned" (선택, 기본값: settings 참조)
    """
    permission_classes = [permissions.IsAuthenticated]
    serializer_class = MessageSerializer
    parser_classes = [MultiPartParser, FormParser, JSONParser]

    def get_queryset(self):
        chat_id = self.kwargs["chat_id"]
        return Message.objects.filter(
            chat__id=chat_id,
            chat__owner=self.request.user
        )
    
    def get_serializer_context(self):
        """Serializer에 request context 명시적 전달 (이미지 절대 URL 생성용)"""
        context = super().get_serializer_context()
        context['request'] = self.request
        return context

    def perform_create(self, serializer):
        """
        메시지 생성 후 VQA 모델 호출
        사용자 메시지인 경우 자동으로 AI 응답 생성
        """
        chat_id = self.kwargs["chat_id"]
        chat = Chat.objects.get(id=chat_id, owner=self.request.user)
        
        # 메시지 저장
        message = serializer.save(chat=chat)
        chat.save()  # updated_at 갱신

        # 사용자 메시지일 때만 VQA 호출
        if message.role == "user":
            image = message.image
            
            # 프론트엔드에서 전달받은 모델 타입 (pretrained=Gemini, finetuned=BLIP)
            model_type = self.request.data.get("model_type", "pretrained")
            use_local = (model_type == "finetuned")
            
            try:
                # VQA 모델에 질문 전달
                answer = ask_vqa(
                    image_path=image.path if image else None,
                    image_url=image.url if image else None,
                    question=message.content,
                    use_local=use_local,
                )
            except Exception as e:
                answer = f"죄송합니다. 모델 처리 중 오류가 발생했습니다: {str(e)}"

            # AI 응답 메시지 생성 (사용된 모델 타입도 저장)
            Message.objects.create(
                chat=chat,
                role="assistant",
                content=answer,
                model_type=model_type
            )


