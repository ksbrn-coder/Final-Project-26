"use client";

import React from "react";
import styles from "./notice.module.css";
import Link from "next/link";

const dummyNotices = [
  {
    id: 1,
    title: "SafeCar 고속도로 안전 관제 시스템 점검 안내",
    author: "관리자",
    date: "2026-05-14",
    views: 128,
    isNotice: true,
  },
  {
    id: 2,
    title: "신규 CCTV 연동 및 차량 인식 모델 업데이트 패치 노트",
    author: "운영팀",
    date: "2026-05-12",
    views: 85,
    isNotice: false,
  },
];

export default function NoticePage() {
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2>공지사항</h2>
        <p>주요 소식과 점검 안내를 확인하세요.</p>
      </div>

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <div className={styles.noticeList}>
            {dummyNotices.map((notice) => (
              <div key={notice.id} className={`${styles.noticeCard} ${notice.isNotice ? styles.priority : ""}`}>
                <div className={styles.cardBadge}>
                  {notice.isNotice ? "공지" : notice.id}
                </div>
                <div className={styles.cardContent}>
                  <Link href={`/board/notice/${notice.id}`} className={styles.cardTitle}>
                    {notice.title}
                  </Link>
                  <div className={styles.cardMeta}>
                    <span>{notice.author}</span>
                    <span className={styles.divider}>|</span>
                    <span>{notice.date}</span>
                    <span className={styles.divider}>|</span>
                    <span>조회수 {notice.views}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </table>
      </div>

      {/* 관리자 권한일 때만 보일 수 있는 글쓰기 버튼 (추후 isLoggedIn 연동) */}
      <div className={styles.actions}>
        <button className={styles.writeBtn}>글쓰기</button>
      </div>
    </div>
  );
}