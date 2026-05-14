"use client";

import React, { useState } from "react";
import styles from "./faq.module.css";
import { ChevronDown, ChevronUp, HelpCircle } from "lucide-react";
import Link from "next/link";

const faqData = [
  {
    id: 1,
    question: "SafeCar 시스템은 어떻게 가입하나요?",
    answer: "SafeCar는 기업용 관제 서비스로, 홈페이지 하단의 '제휴 문의'를 통해 신청 후 관리자 승인을 거쳐 계정이 발급됩니다."
  },
  {
    id: 2,
    question: "차량 인식 정확도가 어느 정도인가요?",
    answer: "현재 SafeCar v2.0 모델 기준 주간 98%, 야간 94% 이상의 인식률을 자랑하며 악천후 시에도 높은 정확도를 유지합니다."
  },
  {
    id: 3,
    question: "과적 차량 알림은 실시간으로 오나요?",
    answer: "네, CCTV 분석 즉시 위반 차량을 식별하여 관제 대시보드와 등록된 관리자의 모바일로 실시간 푸시 알림을 전송합니다."
  }
];

export default function FAQPage() {
  const [openId, setOpenId] = useState<number | null>(null);

  const toggleFaq = (id: number) => {
    setOpenId(openId === id ? null : id); // 이미 열려있으면 닫고, 아니면 해당 ID 열기
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2>자주 묻는 질문 (FAQ)</h2>
        <p>서비스 이용에 대해 궁금하신 점을 확인해 보세요.</p>
      </div>

      <div className={styles.faqList}>
        {faqData.map((item) => (
          <div
            key={item.id}
            className={`${styles.faqItem} ${openId === item.id ? styles.active : ""}`}
          >
            <div className={styles.question} onClick={() => toggleFaq(item.id)}>
              <div className={styles.questionLabel}>
                <HelpCircle size={20} className={styles.icon} />
                <span>{item.question}</span>
              </div>
              {openId === item.id ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
            </div>

            {openId === item.id && (
              <div className={styles.answer}>
                <p>{item.answer}</p>
              </div>
            )}
          </div>
        ))}
      </div>
      <div className={styles.qnaSection}>
        <p className={styles.qnaText}>다른 질문을 남기고 싶다면?</p>
        <Link href="/board/qna" className={styles.qnaButton}>
          1:1 문의하기
        </Link>
      </div>
    </div>
  );
}
