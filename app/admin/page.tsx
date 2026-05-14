// app/admin/page.tsx
"use client";

import Header from "@/components/Header";
import styles from "./admin.module.css"; // 필요시 생성

export default function AdminPage() {
  return (
    <>
      <Header />
      <main style={{ padding: "100px 20px", textAlign: "center" }}>
        <h1>관리자 대시보드</h1>
        <p>SafeCar 시스템의 관리자 전용 공간입니다.</p>
        
        <div style={{ marginTop: "40px", display: "grid", gap: "20px" }}>
          <div className="card">사용자 관리</div>
          <div className="card">CCTV 로그 확인</div>
        </div>
      </main>
    </>
  );
}