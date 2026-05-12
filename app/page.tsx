// src/app/page.tsx
"use client"; // 클라이언트 사이드 로직을 위해 추가

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function HomePage() {
  const router = useRouter();

  useEffect(() => {
    // 💡 로컬 스토리지나 상태 관리 라이브러리에서 로그인 여부를 확인합니다.
    // 예시: localStorage에 'isLoggedIn' 값이 'true'인 경우 바로 대시보드로 이동
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    
    if (isLoggedIn === "true") {
      router.replace("/main"); // push 대신 replace를 쓰면 뒤로가기 시 랜딩으로 오지 않아 깔끔합니다.
    }
  }, [router]);

  return (
    <main className="main-container">
      {/* 1. Hero 섹션 */}
      <section className="hero">
        <div className="hero-content">
          <h1>
            ROAD <br />
            <span className="red">A</span> EYE
          </h1>
          <p className="tag">YOLOv8 AI · REAL-TIME</p>
          <p className="desc">
            CCTV와 AI를 결합한 고속도로 안전 관제 플랫폼.<br />
            위험 객체를 실시간으로 탐지하고 즉각 대응합니다.
          </p>
          <div className="hero-buttons">
            {/* 💡 버튼 클릭 시 바로 로그인 페이지나 대시보드로 가게 연결 */}
            <Link href="/login">
              <button className="primary">모니터링 시작</button>
            </Link>
            <a href="#process">
              <button className="secondary">소개 보기</button>
            </a>
          </div>
        </div>
      </section>

      {/* 2. 프로세스 섹션 */}
      <section id="process" className="process-section">
        <div className="section-header">
          <h2>AI 실시간 안전 관제 프로세스</h2>
          <p>ROAD A EYE는 24시간 멈추지 않고 고속도로의 안전을 지킵니다.</p>
        </div>

        <div className="process-grid">
          <div className="process-item">
            <div className="icon-box">📹</div>
            <h3>CCTV 영상 수집</h3>
            <p>전국 고속도로의 실시간 스트리밍 데이터를 수집합니다.</p>
          </div>

          <div className="process-item">
            <div className="icon-box">🤖</div>
            <h3>YOLOv8 AI 탐지</h3>
            <p>객체 인식 AI가 낙하물, 역주행, 사고를 즉각 탐지합니다.</p>
          </div>

          <div className="process-item">
            <div className="icon-box">💾</div>
            <h3>탐지 기록 저장</h3>
            <p>모든 위험 상황은 고해상도 스냅샷과 함께 DB에 기록됩니다.</p>
          </div>

          <div className="process-item">
            <div className="icon-box">🚨</div>
            <h3>신고 및 알림</h3>
            <p>탐지 즉시 관제 센터와 유관 기관에 긴급 알림을 전송합니다.</p>
          </div>

          <div className="process-item">
            <div className="icon-box">🛠️</div>
            <h3>처리 상태 관리</h3>
            <p>현장 출동 및 조치 완료까지 전체 프로세스를 관리합니다.</p>
          </div>

          <div className="process-item">
            <div className="icon-box">📊</div>
            <h3>통계 및 분석</h3>
            <p>데이터 기반 사고 다발 지역 분석 및 예방 대책을 제시합니다.</p>
          </div>
        </div>
      </section>
    </main>
  );
}