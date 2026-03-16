# VQA ChatBot 백엔드

Visual Question Answering (VQA) 챗봇의 Django REST Framework 백엔드입니다.

## 기능

- **사용자 인증**: JWT 기반 회원가입, 로그인, 로그아웃
- **채팅 관리**: 채팅 CRUD (생성/조회/수정/삭제)
- **VQA 모델**: 이미지에 대한 질문에 답변
  - Pretrained: Google Gemini API
  - Fine-tuned: 로컬 BLIP 모델

## 기술 스택

- Python 3.10+
- Django 6.0
- Django REST Framework
- SimpleJWT (인증)
- Transformers (BLIP VQA)
- Google Generative AI (Gemini)

## 설치 및 실행

### 1. 가상환경 생성 및 활성화

```bash
# 가상환경 생성
python -m venv .venv

# Windows
.venv\Scripts\activate

# macOS/Linux
source .venv/bin/activate
```

### 2. 의존성 설치

```bash
pip install -r requirements.txt
```

### 3. 환경변수 설정

프로젝트 루트에 `.env` 파일을 생성하고 아래 내용을 추가하세요:

```
GEMINI_API_KEY=your_gemini_api_key_here
```

> ⚠️ **주의**: `.env` 파일은 절대 GitHub에 푸시하지 마세요!

### 4. 데이터베이스 마이그레이션

```bash
python manage.py migrate
```

### 5. 서버 실행

```bash
python manage.py runserver
```

서버가 `http://127.0.0.1:8000`에서 실행됩니다.

## Fine-tuned 모델 사용하기

1. Colab에서 BLIP 모델을 훈련시킵니다.
2. 훈련된 모델 파일들을 `models/blip_vqa_finetuned_pt/` 폴더에 넣습니다.
3. **필수 파일**:
   - `config.json` ← 이 파일이 없으면 모델 로딩 실패!
   - `pytorch_model.bin`
   - `preprocessor_config.json`
   - `tokenizer.json`, `tokenizer_config.json`
   - `vocab.txt`, `special_tokens_map.json`

> 💡 `config.json`이 없으면 자동으로 HuggingFace에서 기본 모델을 다운로드합니다.

## API 엔드포인트

| 메서드 | 엔드포인트 | 설명 |
|--------|-----------|------|
| POST | `/api/auth/register/` | 회원가입 |
| POST | `/api/auth/login/` | 로그인 (JWT 토큰 발급) |
| POST | `/api/auth/refresh/` | 토큰 갱신 |
| GET | `/api/auth/me/` | 현재 사용자 정보 |
| GET/POST | `/api/chats/` | 채팅 목록/생성 |
| GET/PATCH/DELETE | `/api/chats/{id}/` | 채팅 상세/수정/삭제 |
| GET/POST | `/api/chats/{id}/messages/` | 메시지 목록/전송 |

## 프로젝트 구조

```
vqa-backend/
├── accounts/          # 사용자 인증 모듈
├── chats/             # 채팅 CRUD 모듈
├── config/            # Django 설정
├── llm/               # VQA 모델 (Gemini, BLIP)
├── models/            # Fine-tuned 모델 파일
├── media/             # 업로드된 이미지
├── .env               # 환경변수 (Git 제외)
└── manage.py
```
