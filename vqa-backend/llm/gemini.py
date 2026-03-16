"""
Google Gemini API 연동
이미지 기반 VQA를 위한 Gemini Vision 호출
"""
import requests
import google.generativeai as genai
from django.conf import settings


def _to_absolute_url(url: str) -> str:
    """
    상대 URL을 절대 URL로 변환
    
    Django의 ImageField.url은 상대 경로를 반환하므로
    Gemini가 접근할 수 있도록 전체 URL로 변환
    """
    if not url:
        return url
    if url.startswith("http://") or url.startswith("https://"):
        return url
    
    base = getattr(settings, "BACKEND_BASE_URL", "http://127.0.0.1:8000")
    if url.startswith("/"):
        return base + url
    return base + "/" + url


def ask_gemini(image_url: str, question: str) -> str:
    """
    Gemini Vision API로 이미지 기반 질문 응답
    
    Args:
        image_url: 이미지 URL (상대 또는 절대 경로)
        question: 사용자 질문
    
    Returns:
        Gemini 모델의 답변 문자열
    """
    api_key = getattr(settings, "GEMINI_API_KEY", None)
    if not api_key:
        return "GEMINI_API_KEY가 설정되어 있지 않아요."

    # Gemini API 설정
    genai.configure(api_key=api_key)
    model_name = getattr(settings, "GEMINI_MODEL", "gemini-1.5-flash")
    model = genai.GenerativeModel(model_name)

    # 이미지 다운로드
    abs_url = _to_absolute_url(image_url)
    img_bytes = requests.get(abs_url, timeout=30).content

    # 멀티모달 요청 (텍스트 + 이미지)
    response = model.generate_content([
        question,
        {"mime_type": "image/jpeg", "data": img_bytes},
    ])
    
    return (response.text or "").strip() or "답변을 생성하지 못했어요."
