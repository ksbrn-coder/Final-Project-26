"use client";

import React from "react";
import { useParams, useRouter } from "next/navigation";
import styles from "./detail.module.css";
import { ArrowLeft, Clock, User, Eye } from "lucide-react";

// 💡 목록에서 썼던 더미 데이터와 형식을 맞춥니다. (실제로는 API에서 가져오게 됩니다)
const dummyNotices = [
  {
    id: 1,
    title: "SafeCar 고속도로 안전 관제 시스템 점검 안내",
    content: `안녕하세요. SafeCar 운영팀입니다.
    
시스템 안정성 향상을 위해 고속도로 CCTV 분석 서버 점검을 실시할 예정입니다.
점검 시간 동안 일시적으로 실시간 모니터링이 지연될 수 있으니 양해 부탁드립니다.

- 일시: 2026년 05월 20일 01:00 ~ 04:00
- 대상: 전국 고속도로 CCTV 분석 시스템
- 내용: AI 모델 최적화 및 DB 인덱스 점검`,
    author: "관리자",
    date: "2026-05-14",
    views: 128,
  },
  {
    id: 2,
    title: "신규 CCTV 연동 및 차량 인식 모델 업데이트 패치 노트",
    content: "차량 인식 모델이 v2.0으로 업데이트되었습니다. 이제 화물차의 과적 여부를 더 정확하게 식별할 수 있습니다.",
    author: "운영팀",
    date: "2026-05-12",
    views: 85,
  },
];

export default function NoticeDetailPage() {
  const params = useParams();
  const router = useRouter();
  const isAdmin = true;

  const notice = dummyNotices.find((n) => n.id === Number(params.id));

  const handleDelete = () => {
    if (confirm("정말로 이 공지사항을 삭제하시겠습니까?")) {
      // 삭제 로직 실행 (API 호출 등)
      alert("삭제되었습니다.");
      router.push("/board/notice");
    }
  };

  if (!notice) return <div className={styles.container}>글을 찾을 수 없습니다.</div>;

  return (
    <div className={styles.container}>
      {/* 상단 헤더: 뒤로가기 버튼과 제목 */}
      <button className={styles.backBtn} onClick={() => router.back()}>
        <ArrowLeft size={18} /> 목록으로 돌아가기
      </button>

      <div className={styles.article}>
        <header className={styles.articleHeader}>
          <h1 className={styles.title}>{notice.title}</h1>
          <div className={styles.meta}>
            <span className={styles.metaItem}><User size={14} /> {notice.author}</span>
            <span className={styles.metaItem}><Clock size={14} /> {notice.date}</span>
            <span className={styles.metaItem}><Eye size={14} /> {notice.views}</span>
          </div>
        </header>

        <section className={styles.content}>
          {/* 줄바꿈을 적용하기 위해 스타일을 지정하거나 pre 태그 등을 사용합니다. */}
          <p className={styles.text}>{notice.content}</p>
        </section>

        <footer className={styles.articleFooter}>
          <button className={styles.listBtn} onClick={() => router.push("/board/notice")}>
            목록
          </button>

          {isAdmin && (
            <div className={styles.adminActions}>
              <button
                className={styles.editBtn}
                onClick={() => router.push(`/board/notice/${notice.id}/edit`)}
              >
                수정
              </button>
              <button className={styles.deleteBtn} onClick={handleDelete}>
                삭제
              </button>
            </div>
          )}
        </footer>
      </div>
    </div>
  );
}