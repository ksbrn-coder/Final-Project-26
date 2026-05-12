"use client";

import React from 'react';
import { Activity, Car, Video, Target, ShieldCheck } from 'lucide-react';
import styles from './TopStats.module.css';

export default function TopStats() {
  // 통계 데이터 배열 (추후 백엔드에서 fetch한 데이터로 교체 가능)
  const stats = [
    {
      id: 1,
      label: "오늘 감지 수",
      value: "482건",
      trend: "▲ 12.4%",
      trendDir: "up",
      icon: <Activity size={20} />,
      sub: "전체 감지 건수"
    },
    {
      id: 2,
      label: "위험 차량",
      value: "23건",
      trend: "▲ 8.7%",
      trendDir: "up",
      icon: <Car size={20} />,
      sub: "긴급 위험 차량"
    },
    {
      id: 3,
      label: "활성 CCTV",
      value: "12/15",
      trend: "온라인/전체",
      trendDir: "neutral",
      icon: <Video size={20} />,
      sub: "정상 작동 중"
    },
    {
      id: 4,
      label: "AI 정확도",
      value: "94.7%",
      trend: "▲ 2.1%",
      trendDir: "up",
      icon: <Target size={20} />,
      sub: "YOLOv8 기준"
    },
    {
      id: 5,
      label: "시스템 상태",
      value: "정상",
      trend: "● LIVE",
      trendDir: "safe",
      icon: <ShieldCheck size={20} />,
      sub: "모든 시스템 정상"
    }
  ];

  return (
    <div className={styles.container}>
      {stats.map((item) => (
        <div key={item.id} className={styles.statCard}>
          <div className={styles.header}>
            <span className={styles.iconWrapper}>{item.icon}</span>
            <span className={`${styles.trend} ${styles[item.trendDir]}`}>
              {item.trend}
            </span>
          </div>
          <div className={styles.body}>
            <p className={styles.label}>{item.label}</p>
            <h2 className={styles.value}>{item.value}</h2>
            <p className={styles.sub}>{item.sub}</p>
          </div>
        </div>
      ))}
    </div>
  );
}