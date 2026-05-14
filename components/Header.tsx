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
      sub: ["비어클 체크", "번호판 인식", "속도 측정"],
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
      sub: ["공지사항", "자주 묻는 질문", "1:1 문의"],
    },
  ];

  return (
    <header
      id="header"
      className={`${isHovered ? "expanded" : ""} ${isMenuOpen ? "mobile-open" : ""}`}
    >
      <div className="nav-container">
        {/* 1. 모바일 햄버거 버튼 */}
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

        {/* 2. 중앙 메뉴 (동적 경로 연결 수정) */}
        <nav
          className={`menu ${isMenuOpen ? "active" : ""}`}
          onMouseEnter={() => setIsHovered(true)}
          // 💡 즉시 닫지 않고 0.2초 정도 여유를 줍니다.
          onMouseLeave={() => {
            setTimeout(() => {
              setIsHovered(false);
            }, 200);
          }}
          >
          {menuItems.map((item, idx) => {
            if (item.adminOnly && !isLoggedIn) return null;
            return (
              <div key={idx} className="menu-column">
                <span className="main-menu-a">
                  <span className="menu-icon">{item.icon}</span>
                  {item.title}
                </span>
                <div
                  className={`sub-menu-list ${isHovered || isMenuOpen ? "visible" : ""}`}
                >
                  {item.sub.map((subItem, sIdx) => {
                    // 💡 여기서 각 서브 메뉴의 실제 주소를 설정합니다.
                    let targetHref = "/";

                    if (item.title === "게시판") {
                      if (subItem === "공지사항") targetHref = "/board/notice";
                      else if (subItem === "자주 묻는 질문") targetHref = "/board/faq";
                      else if (subItem === "1:1 문의") targetHref = "/board/qna";
                    }
                    else if (item.title === "ROAD A EYE란") {
                      targetHref = subItem === "프로젝트 개요" ? "/about/intro" : "/about/info";
                    }

                    return (
                      <Link key={sIdx} href={targetHref} className="sub-menu-a">
                        {subItem}
                      </Link>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </nav>

        {/* 3. 우측 사용자 액션 메뉴 */}
        <div className="actions">
          {isLoggedIn ? (
            <>
              {/* 알림 센터 */}
              <div className="action-item-group">
                <button className="action-btn"><Bell size={20} /></button>
                <div className="user-dropdown">
                  <div className="dropdown-header">알림 센터</div>
                  <Link href="/history"><History size={14} /> 알림 이력</Link>
                  <button className="dropdown-item"><CheckCheck size={14} /> 모두 읽음 표시</button>
                  <button className="dropdown-item delete-action"><Trash2 size={14} /> 알림 삭제</button>
                </div>
              </div>

              {/* 환경 설정 */}
              <div className="action-item-group">
                <button className="action-btn"><Settings size={20} /></button>
                <div className="user-dropdown">
                  <div className="dropdown-header">환경 설정</div>
                  <Link href="/settings/push"><BellRing size={14} /> 푸시 알림 설정</Link>
                  <Link href="/settings/info"><ToggleLeft size={14} /> 알림 정보 설정</Link>
                  <Link href="/settings/etc"><Sliders size={14} /> 그 외 설정</Link>
                </div>
              </div>

              {/* 마이페이지 */}
              <div className="action-item-group">
                <button className="user-profile-btn">
                  <span>{userName ? `${userName} 관리자님` : "관리자님"}</span>
                </button>
                <div className="user-dropdown">
                  <div className="dropdown-header">내 계정</div>
                  <Link href="/profile/email"><Mail size={14} /> SMS / 이메일 설정</Link>
                  <Link href="/profile/edit"><Lock size={14} /> 개인 정보 변경</Link>
                  <Link href="/profile/delete" className="danger-text"><UserMinus size={14} /> 회원 탈퇴 / 수정</Link>
                </div>
              </div>

              <button className="login-trigger logout" onClick={handleLogout}>로그아웃</button>
            </>
          ) : (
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