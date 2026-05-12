"use client";

import {
  Info,
  LayoutDashboard,
  Car,
  ShieldCheck,
  ClipboardList,
  Bell,
  Settings,
  User,
  History,
  CheckCheck,
  Trash2,
  BellRing,
  Sliders,
  ToggleLeft,
  Mail,
  Lock,
  UserMinus,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";
import ThemeToggle from "./ThemeToggle";
import Link from "next/link";

export default function Header() {
  const [isHovered, setIsHovered] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const userName = ""; 
  const handleLogout = () => setIsLoggedIn(false);

  // 메인 네비게이션 메뉴
  const menuItems = [
    {
      title: "ROAD A EYE란",
      icon: <Info size={18} />,
      sub: ["프로젝트 개요", "개발 정보"],
    },
    {
      title: "통합 관제 시스템",
      icon: <LayoutDashboard size={18} />,
      sub: ["실시간 모니터링", "사고 감지 알림", "CCTV 연동"],
    },
    {
      title: "차량 분석",
      icon: <Car size={18} />,
      sub: ["바이클 체크", "번호판 인식", "속도 측정"],
    },
    {
      title: "관리자 시스템",
      icon: <ShieldCheck size={18} />,
      sub: ["사용자 관리", "로그 조회", "시스템 설정"],
      adminOnly: true,
    },
    {
      title: "게시판",
      icon: <ClipboardList size={18} />,
      sub: ["공지사항", "Q&A", "자유게시판"],
    },
  ];


  
  return (
    <header
      id="header"
      className={`${isHovered ? "expanded" : ""} ${isMenuOpen ? "mobile-open" : ""}`}
    >
      <div className="nav-container">
        {/* 1. 모바일 햄버거 버튼 (화면이 작을 때만 보임) */}
        <button
          className="mobile-toggle"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <div className="logo">
          <Link
            href="/"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            ROAD <span className="red">A</span> EYE
          </Link>
        </div>

        {/* 2. 중앙 메뉴 (모바일에서는 세로로 나열됨) */}
        <nav
          className={`menu ${isMenuOpen ? "active" : ""}`}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {menuItems.map((item, idx) => {
            if (item.adminOnly && !isLoggedIn) return null;
            return (
              <div key={idx} className="menu-column">
                <a href="#" className="main-menu-a">
                  <span className="menu-icon">{item.icon}</span>
                  {item.title}
                </a>
                <div
                  className={`sub-menu-list ${isHovered || isMenuOpen ? "visible" : ""}`}
                >
                  {item.sub.map((subItem, sIdx) => (
                    <a key={sIdx} href="#" className="sub-menu-a">
                      {subItem}
                    </a>
                  ))}
                </div>
              </div>
            );
          })}
        </nav>

        {/* 우측 사용자 액션 메뉴 */}
        <div className="actions">
          {isLoggedIn ? (
            <>
              {/* 1. 알림 목록 (종) */}
              <div className="action-item-group">
                <button className="action-btn">
                  <Bell size={20} />
                </button>
                <div className="user-dropdown">
                  <div className="dropdown-header">알림 센터</div>
                  <a href="#">
                    <History size={14} /> 알림 이력
                  </a>
                  <a href="#">
                    <CheckCheck size={14} /> 모두 읽음 표시
                  </a>
                  <a href="#" className="delete-action">
                    <Trash2 size={14} /> 알림 삭제
                  </a>
                </div>
              </div>

              {/* 2. 설정 메뉴 (톱니바퀴) */}
              <div className="action-item-group">
                <button className="action-btn">
                  <Settings size={20} />
                </button>
                <div className="user-dropdown">
                  <div className="dropdown-header">환경 설정</div>
                  <a href="#">
                    <BellRing size={14} /> 푸시 알림 설정
                  </a>
                  <a href="#">
                    <ToggleLeft size={14} /> 알림 정보 설정
                  </a>
                  <a href="#">
                    <Sliders size={14} /> 그 외 설정
                  </a>
                </div>
              </div>

              {/* 3. 마이페이지 (관리자명) */}
              <div className="action-item-group">
                <button className="user-profile-btn">
                  <span>{userName ? `${userName} 관리자님` : "관리자님"}</span>
                </button>
                <div className="user-dropdown">
                  <div className="dropdown-header">내 계정</div>
                  <a href="#">
                    <Mail size={14} /> SMS / 이메일 설정
                  </a>
                  <a href="#">
                    <Lock size={14} /> 개인 정보 변경
                  </a>
                  <a href="#" className="danger-text">
                    <UserMinus size={14} /> 회원 탈퇴 / 수정
                  </a>
                </div>
              </div>

              <button
                      className="login-trigger logout"
                      onClick={handleLogout} // 실제 로그아웃 함수로 연결 예정
                    >
                로그아웃
              </button>
            </>
          ) : (
            /* 이 부분을 아래와 같이 수정하세요 */
            <Link href="/login">
              <button className="login-trigger">로그인하세요</button>
            </Link>
          )}
          <ThemeToggle />
        </div>
      </div>
      <div className={`header-bg-panel ${isHovered ? "visible" : ""}`} />
    </header>
  );
}
