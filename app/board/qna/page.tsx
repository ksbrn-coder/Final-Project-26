// app/board/qna/page.tsx
"use client";

import React, { useState } from "react";
import Link from "next/link";
import styles from "./qna.module.css";
import { Lock, PenSquare } from "lucide-react";

export default function QNAPage() {
  // 실제로는 API로 가져올 데이터 예시입니다.
  const [qnaList] = useState([
    { id: 2, title: "개인 정보 변경은 어디서 하나요?", author: "김사브리나", date: "2026-05-14", status: "답변완료", isSecret: true },
    { id: 1, title: "SafeCar 시스템 가입 문의", author: "김사브리나2", date: "2026-05-13", status: "검토중", isSecret: true },
  ]);

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2>1:1 문의</h2>
        <p>주요 문의 사항과 답변을 확인하세요.</p>
        <div className={styles.titleLine} /> {/* image_b0ac19.png의 붉은 선 */}
      </div>

      <table className={styles.table}>
        <thead>
          <tr>
            <th>번호</th>
            <th>제목</th>
            <th>작성자</th>
            <th>등록일</th>
            <th>상태</th>
          </tr>
        </thead>
        <tbody>
          {qnaList.map((item) => (
            <tr key={item.id} className={styles.row}>
              <td>{item.id}</td>
              <td className={styles.titleCell}>
                {item.isSecret && <Lock size={16} className={styles.lockIcon} />}
                <span>{item.title}</span>
              </td>
              <td>{item.author}</td>
              <td>{item.date}</td>
              <td><span className={item.status === "답변완료" ? styles.completed : styles.pending}>{item.status}</span></td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className={styles.footer}>
        <Link href="/board/qna/write" className={styles.writeButton}>
          <PenSquare size={18} /> 글쓰기
        </Link>
      </div>
    </div>
  );
}