# 🤖 VQA ChatBot

이미지에 대해 질문하면 AI가 답변해주는 **Visual Question Answering** 챗봇 웹 애플리케이션입니다.

![Python](https://img.shields.io/badge/Python-3.10+-blue?logo=python)
![Django](https://img.shields.io/badge/Django-REST_Framework-green?logo=django)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite)

## ✨ 주요 기능

- 🔐 **JWT 인증** — 회원가입, 로그인, 자동 토큰 갱신
- 💬 **채팅 인터페이스** — Microsoft Copilot 스타일 UI
- 🖼️ **이미지 기반 Q&A** — 이미지를 업로드하고 질문하면 AI가 답변
- 🔄 **모델 전환** — Gemini (Pretrained) ↔ BLIP (Fine-tuned) 실시간 토글

## 🛠️ 기술 스택

| 구분 | 기술 |
|------|------|
| **Backend** | Python, Django REST Framework, SimpleJWT, PostgreSQL |
| **Frontend** | React, Vite, TailwindCSS, React Router |
| **AI Models** | Google Gemini API, Salesforce BLIP (HuggingFace Transformers) |

## 📁 프로젝트 구조

```
vqa-project/
├── vqa-backend/       # Django REST API 서버
│   ├── accounts/      # 사용자 인증
│   ├── chats/         # 채팅 CRUD
│   ├── llm/           # VQA 모델 (Gemini, BLIP)
│   ├── config/        # Django 설정
│   └── README.md
├── vqa-client/        # React 프론트엔드
│   ├── src/
│   │   ├── components/  # 재사용 컴포넌트
│   │   ├── context/     # 인증 Context
│   │   └── pages/       # 페이지 컴포넌트
│   └── README.md
└── .gitignore
```

## 🚀 시작하기

### 사전 요구사항

- Python 3.10+
- Node.js 18+
- PostgreSQL
- Google Gemini API Key

### 1. 백엔드 설정

```bash
cd vqa-backend

# 가상환경 생성 및 활성화
python -m venv .venv
.venv\Scripts\activate        # Windows
# source .venv/bin/activate   # macOS/Linux

# 의존성 설치
pip install -r requirements.txt

# 환경변수 설정
cp .env.example .env
# .env 파일을 열어 실제 값으로 수정

# DB 마이그레이션 및 서버 실행
python manage.py migrate
python manage.py runserver
```

### 2. 프론트엔드 설정

```bash
cd vqa-client

# 의존성 설치
npm install

# 환경변수 설정
cp .env.example .env

# 개발 서버 실행
npm run dev
```

### 3. 접속

- 프론트엔드: http://localhost:5173
- 백엔드 API: http://localhost:8000

## 📖 상세 문서

- [백엔드 README](./vqa-backend/README.md) — API 엔드포인트, 모델 설정 등
- [프론트엔드 README](./vqa-client/README.md) — 컴포넌트 구조, 사용 방법 등
