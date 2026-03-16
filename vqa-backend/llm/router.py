"""
VQA 모델 라우터
프론트엔드에서 선택한 모델에 따라 BLIP 또는 Gemini 호출
"""
from typing import Optional
from django.conf import settings

from .gemini import ask_gemini
from .blip_vqa import ask_blip_vqa


def ask_vqa(
    *,
    image_path: Optional[str],
    image_url: Optional[str],
    question: str,
    use_local: Optional[bool] = None,  # 프론트엔드에서 전달받은 모델 선택
) -> str:
    """
    VQA(Visual Question Answering) 메인 함수
    
    Args:
        image_path: 로컬 이미지 파일 경로 (BLIP용)
        image_url: 이미지 URL (Gemini용)
        question: 사용자 질문
        use_local: True=BLIP, False=Gemini, None=settings 참조
    
    Returns:
        AI 모델의 답변 문자열
    """
    question = (question or "").strip()
    if not question:
        return "질문이 비어 있어요."

    # use_local이 명시적으로 전달되지 않으면 settings 참조
    if use_local is None:
        use_local = getattr(settings, "USE_LOCAL_VQA", False)

    # 1) 로컬 BLIP 모델 시도
    if use_local:
        if image_path:
            try:
                return ask_blip_vqa(image_path=image_path, question=question)
            except Exception as e:
                # BLIP 실패 시 Gemini로 폴백
                if image_url:
                    return ask_gemini(image_url=image_url, question=question)
                return f"BLIP 모델 오류: {str(e)}"
        else:
            # 이미지 경로가 없으면 Gemini 시도
            if image_url:
                return ask_gemini(image_url=image_url, question=question)
            return "이미지가 없어서 답변을 만들 수 없어요."

    # 2) Gemini API 사용
    if image_url:
        return ask_gemini(image_url=image_url, question=question)

    return "이미지 경로/URL이 없어서 답변을 만들 수 없어요."


