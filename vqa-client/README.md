# VQA ChatBot 프론트엔드

Visual Question Answering (VQA) 챗봇의 React 프론트엔드입니다.

## 기능

- **로그인/회원가입**: JWT 인증 기반
- **채팅 인터페이스**: Microsoft Copilot 스타일 UI
- **이미지 업로드**: 이미지에 대한 질문 가능
- **모델 전환**: Pretrained ↔ Fine-tuned 토글

## 기술 스택

- React 19
- Vite
- React Router DOM
- TailwindCSS
- Lucide React (아이콘)
- React Markdown

## 설치 및 실행

### 1. Node.js 설치

[Node.js 공식 사이트](https://nodejs.org/)에서 LTS 버전을 설치하세요.

### 2. 의존성 설치

```bash
npm install
```

### 3. 환경변수 설정

프로젝트 루트에 `.env` 파일을 생성하고 아래 내용을 추가하세요:

```
VITE_API_BASE_URL=http://127.0.0.1:8000
```

> 💡 백엔드 서버 주소가 다르면 위 값을 수정하세요.

### 4. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 `http://localhost:5173`을 열어 확인하세요.

## 빌드

```bash
npm run build
```

빌드된 파일은 `dist/` 폴더에 생성됩니다.

## 프로젝트 구조

```
vqa-client/
├── public/                # 정적 파일
├── src/
│   ├── components/        # 재사용 컴포넌트
│   │   ├── chat/          # 채팅 관련 컴포넌트
│   │   │   ├── Sidebar.jsx
│   │   │   ├── ChatHeader.jsx
│   │   │   ├── MessageList.jsx
│   │   │   └── MessageInput.jsx
│   │   └── ui/            # 공통 UI 컴포넌트
│   │       └── Modal.jsx
│   ├── context/           # React Context (인증)
│   ├── pages/             # 페이지 컴포넌트
│   │   ├── Login.jsx
│   │   └── ChatInterface.jsx
│   ├── App.jsx            # 라우팅 설정
│   ├── main.jsx           # 진입점
│   └── index.css          # 전역 스타일
├── .env                   # 환경변수 (Git 제외)
├── package.json
└── vite.config.js
```

## 사용 방법

1. 회원가입 또는 로그인
2. "New Chat" 버튼으로 새 채팅 생성 (또는 메시지 입력 시 자동 생성)
3. 이미지 업로드 (선택)
4. 질문 입력 후 전송
5. AI의 답변 확인

## 모델 선택

입력창 왼쪽의 드롭다운에서 사용할 모델을 선택할 수 있습니다:
- **Gemini**: Google Gemini API 사용 (자연어 처리 우수)
- **Fine-tuned**: 로컬 BLIP 모델 사용 (오프라인 가능)

> 💡 각 메시지에는 생성한 모델이 표시됩니다.

