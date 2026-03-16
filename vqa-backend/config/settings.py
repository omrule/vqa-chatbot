"""
VQA ChatBot 백엔드 설정 파일
"""
from pathlib import Path
from dotenv import load_dotenv
import os

# .env 파일에서 환경변수 로드
load_dotenv()

# 프로젝트 루트 경로
BASE_DIR = Path(__file__).resolve().parent.parent

# ──────────────────────────────────────────────────────────────
# 보안 설정
# ──────────────────────────────────────────────────────────────
# 배포 시 .env에 DJANGO_SECRET_KEY, DEBUG 설정 필요
SECRET_KEY = os.getenv("DJANGO_SECRET_KEY", "django-insecure-dev-key-change-in-production")
DEBUG = os.getenv("DEBUG", "True") == "True"
ALLOWED_HOSTS = os.getenv("ALLOWED_HOSTS", "").split(",") if os.getenv("ALLOWED_HOSTS") else []

# ──────────────────────────────────────────────────────────────
# 앱 및 미들웨어 설정
# ──────────────────────────────────────────────────────────────
INSTALLED_APPS = [
    "django.contrib.admin",
    "django.contrib.auth",
    "django.contrib.contenttypes",
    "django.contrib.sessions",
    "django.contrib.messages",
    "django.contrib.staticfiles",
    # 서드파티 앱
    "rest_framework",
    "corsheaders",
    # 로컬 앱
    "accounts",  # 사용자 인증
    "chats",     # 채팅 기능
]

MIDDLEWARE = [
    "corsheaders.middleware.CorsMiddleware",  # CORS 처리 (가장 먼저 실행되어야 함)
    "django.middleware.security.SecurityMiddleware",
    "django.contrib.sessions.middleware.SessionMiddleware",
    "django.middleware.common.CommonMiddleware",
    "django.middleware.csrf.CsrfViewMiddleware",
    "django.contrib.auth.middleware.AuthenticationMiddleware",
    "django.contrib.messages.middleware.MessageMiddleware",
    "django.middleware.clickjacking.XFrameOptionsMiddleware",
]

ROOT_URLCONF = "config.urls"

TEMPLATES = [
    {
        "BACKEND": "django.template.backends.django.DjangoTemplates",
        "DIRS": [],
        "APP_DIRS": True,
        "OPTIONS": {
            "context_processors": [
                "django.template.context_processors.request",
                "django.contrib.auth.context_processors.auth",
                "django.contrib.messages.context_processors.messages",
            ],
        },
    },
]

WSGI_APPLICATION = "config.wsgi.application"

# ──────────────────────────────────────────────────────────────
# 데이터베이스 (PostgreSQL)
# ──────────────────────────────────────────────────────────────
DATABASES = {
    "default": {
        "ENGINE": "django.db.backends.postgresql",
        "NAME": os.getenv("DB_NAME", "vqa_db"),
        "USER": os.getenv("DB_USER", "postgres"),
        "PASSWORD": os.getenv("DB_PASSWORD"),
        "HOST": os.getenv("DB_HOST", "localhost"),
        "PORT": os.getenv("DB_PORT", "5432"),
    }
}

# ──────────────────────────────────────────────────────────────
# 비밀번호 검증
# ──────────────────────────────────────────────────────────────
AUTH_PASSWORD_VALIDATORS = [
    {"NAME": "django.contrib.auth.password_validation.UserAttributeSimilarityValidator"},
    {"NAME": "django.contrib.auth.password_validation.MinimumLengthValidator"},
    {"NAME": "django.contrib.auth.password_validation.CommonPasswordValidator"},
    {"NAME": "django.contrib.auth.password_validation.NumericPasswordValidator"},
]

# ──────────────────────────────────────────────────────────────
# 지역화 설정
# ──────────────────────────────────────────────────────────────
LANGUAGE_CODE = "en-us"
TIME_ZONE = "UTC"
USE_I18N = True
USE_TZ = True

# ──────────────────────────────────────────────────────────────
# 정적 파일 및 미디어 파일
# ──────────────────────────────────────────────────────────────
STATIC_URL = "static/"
MEDIA_URL = "/media/"
MEDIA_ROOT = BASE_DIR / "media"  # 업로드된 이미지 저장 경로

# ──────────────────────────────────────────────────────────────
# CORS 설정 (프론트엔드 허용 도메인)
# ──────────────────────────────────────────────────────────────
CORS_ALLOWED_ORIGINS = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
]

# ──────────────────────────────────────────────────────────────
# 인증 설정
# ──────────────────────────────────────────────────────────────
AUTH_USER_MODEL = "accounts.User"  # 커스텀 유저 모델

REST_FRAMEWORK = {
    "DEFAULT_AUTHENTICATION_CLASSES": (
        "rest_framework_simplejwt.authentication.JWTAuthentication",  # JWT 인증 (주로 사용)
        "rest_framework.authentication.SessionAuthentication",
        "rest_framework.authentication.BasicAuthentication",
    ),
}

# ──────────────────────────────────────────────────────────────
# LLM / VQA 모델 설정
# ──────────────────────────────────────────────────────────────
# Gemini API 설정 (.env에서 로드)
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
GEMINI_MODEL = "gemini-3-flash-preview"

# True: 로컬 BLIP 모델 사용 | False: Gemini API 사용
USE_LOCAL_VQA = True

# Gemini가 이미지 URL에 접근할 때 사용할 서버 주소
BACKEND_BASE_URL = os.getenv("BACKEND_BASE_URL", "http://127.0.0.1:8000")

# Fine-tuned BLIP 모델 경로
VQA_MODEL_DIR = BASE_DIR / "models" / "blip_vqa_finetuned_pt"

# 로컬 모델이 없을 경우 HuggingFace에서 다운로드할 모델명
VQA_MODEL_NAME = "Salesforce/blip-vqa-base"