/**
 * 인증 Context
 * 로그인, 로그아웃, 회원가입 상태 관리
 */
import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

// 백엔드 API 주소 (.env에서 로드, 없으면 localhost 사용)
const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

/**
 * 인증 Provider 컴포넌트
 * 앱 전체에서 사용자 인증 상태 공유
 */
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);      // 현재 로그인된 사용자
  const [loading, setLoading] = useState(true); // 초기 토큰 확인 중

  // 앱 마운트 시 저장된 토큰으로 자동 로그인 시도
  useEffect(() => {
    const accessToken = localStorage.getItem('vqa_access');
    if (accessToken) {
      fetch(`${API_BASE}/api/auth/me/`, {
        headers: { 'Authorization': `Bearer ${accessToken}` },
      })
        .then(res => {
          if (res.ok) return res.json();
          throw new Error('Token expired');
        })
        .then(userData => setUser(userData))
        .catch(() => {
          // 토큰 만료 시 저장소 정리
          localStorage.removeItem('vqa_access');
          localStorage.removeItem('vqa_refresh');
        })
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  /**
   * 로그인
   * @param {string} username - 아이디
   * @param {string} password - 비밀번호
   * @returns {Promise<Object>} 사용자 정보
   */
  const login = async (username, password) => {
    const res = await fetch(`${API_BASE}/api/auth/login/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });

    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      throw new Error(errorData.detail || '로그인에 실패했습니다.');
    }

    // JWT 토큰 저장
    const tokens = await res.json();
    localStorage.setItem('vqa_access', tokens.access);
    localStorage.setItem('vqa_refresh', tokens.refresh);

    // 사용자 정보 조회
    const meRes = await fetch(`${API_BASE}/api/auth/me/`, {
      headers: { 'Authorization': `Bearer ${tokens.access}` },
    });
    const userData = await meRes.json();
    setUser(userData);
    return userData;
  };

  /**
   * 로그아웃
   * 사용자 상태 초기화 및 토큰 삭제
   */
  const logout = () => {
    setUser(null);
    localStorage.removeItem('vqa_access');
    localStorage.removeItem('vqa_refresh');
  };

  /**
   * 회원가입
   * @param {string} username - 아이디
   * @param {string} password - 비밀번호
   * @param {string} nickname - 닉네임
   * @returns {Promise<Object>} 사용자 정보 (자동 로그인됨)
   */
  const register = async (username, password, nickname) => {
    const res = await fetch(`${API_BASE}/api/auth/register/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password, nickname }),
    });

    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      const errorMsg = errorData.username?.[0] || errorData.password?.[0] || '회원가입에 실패했습니다.';
      throw new Error(errorMsg);
    }

    // 회원가입 성공 후 자동 로그인
    return login(username, password);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, register, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

/**
 * 인증 Context 사용 훅
 * @returns {{ user: Object, login: Function, logout: Function, register: Function, loading: boolean }}
 */
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
