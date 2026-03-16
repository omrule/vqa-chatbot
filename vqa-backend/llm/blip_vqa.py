"""
BLIP VQA 모델 로컬 실행
Salesforce BLIP 모델을 사용한 Visual Question Answering
"""
from __future__ import annotations
from functools import lru_cache
from pathlib import Path
from PIL import Image
from django.conf import settings


@lru_cache(maxsize=1)
def _load_blip():
    """
    BLIP 모델 로딩 (최초 1회만 실행, 이후 캐싱)
    
    로딩 우선순위:
        1. VQA_MODEL_DIR에서 로컬 모델 로드 (fine-tuned)
        2. 로컬 모델이 없으면 HuggingFace에서 다운로드
    
    Returns:
        (processor, model) 튜플
    """
    from transformers import BlipProcessor, BlipForQuestionAnswering

    model_dir = getattr(settings, "VQA_MODEL_DIR", None)
    model_name = getattr(settings, "VQA_MODEL_NAME", "Salesforce/blip-vqa-base")

    # 로컬 모델 경로 확인
    if model_dir:
        model_dir = Path(model_dir)
        # config.json이 있어야 유효한 모델 디렉토리
        if model_dir.exists() and (model_dir / "config.json").exists():
            source = str(model_dir)
            print(f"[BLIP] 로컬 모델 로딩: {source}")
        else:
            print(f"[BLIP] 로컬 모델 경로가 유효하지 않음 ({model_dir})")
            print(f"[BLIP] HuggingFace에서 다운로드: {model_name}")
            source = model_name
    else:
        source = model_name

    processor = BlipProcessor.from_pretrained(source)
    model = BlipForQuestionAnswering.from_pretrained(source)
    model.eval()  # 추론 모드
    
    return processor, model


def ask_blip_vqa(*, image_path: str, question: str) -> str:
    """
    BLIP 모델로 이미지 기반 질문 응답
    
    Args:
        image_path: 로컬 이미지 파일 경로
        question: 사용자 질문
    
    Returns:
        BLIP 모델의 답변 문자열
    """
    processor, model = _load_blip()

    # 이미지 로드 및 전처리
    image = Image.open(image_path).convert("RGB")
    inputs = processor(image, question, return_tensors="pt")

    # 추론 (CPU에서 실행)
    out = model.generate(**inputs, max_new_tokens=30)
    answer = processor.decode(out[0], skip_special_tokens=True)
    
    return (answer or "").strip() or "답변을 생성하지 못했어요."
