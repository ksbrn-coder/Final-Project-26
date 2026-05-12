"use client";

import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react"; // 아이콘 불러오기

export default function ThemeToggle() {
  const [mounted, setMounted] = useState(false);

  // 1. 초기값 설정 (브라우저 환경 확인)
  const [theme, setTheme] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("theme") || "dark";
    }
    return "dark";
  });

  // 2. 마운트 확인 (비동기 처리로 에러 회피)
  useEffect(() => {
    // 테마 속성 적용
    document.documentElement.setAttribute("data-theme", theme);

    // 🔥 핵심: setTimeout을 사용하여 setState를 비동기적으로 호출합니다.
    // 이렇게 하면 리액트의 현재 렌더링 흐름을 방해하지 않습니다.
    const timer = setTimeout(() => {
      setMounted(true);
    }, 0);

    return () => clearTimeout(timer); // 메모리 누수 방지
  }, [theme]);

  // 3. 테마 변경 함수
  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
  };

  // 마운트 전에는 레이아웃 깨짐 방지를 위해 투명한 버튼 영역만 렌더링
  if (!mounted) {
    return <div style={{ width: '100px', height: '35px', opacity: 0 }} />;
  }

  return (
    <button 
      onClick={toggleTheme} 
      className="theme-toggle-btn"
      aria-label="테마 변경"
    >
      {/* 테마 상태에 따라 Sun 또는 Moon 아이콘 표시 */}
      {theme === "dark" ? (
        <Sun size={20} color="white" /> 
      ) : (
        <Moon size={20} color="#e11d48" /> /* 라이트 모드일 때 핫핑크색 적용 */
      )}
    </button>
  );
}