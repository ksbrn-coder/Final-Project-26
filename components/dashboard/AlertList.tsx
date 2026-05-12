"use client";

import React from 'react';
import { AlertTriangle, Bell, Clock, MapPin } from 'lucide-react';
import styles from './AlertList.module.css';

// 샘플 데이터 (추후 API 연결 시 이 구조를 사용하세요)
const alertData = [
  { id: 1, type: "킥보드 불법 진입", location: "서울TG 진입로 3", time: "오후 02:23", level: "critical" },
  { id: 2, type: "오토바이 역주행", location: "부산TG 2차로", time: "오후 01:45", level: "danger" },
  { id: 3, type: "전동킥보드 고속도로 진입", location: "대전TG 진입램프", time: "오후 01:25", level: "critical" },
  { id: 4, type: "미분류 이동체 감지", location: "인천TG 출구", time: "오후 01:10", level: "warning" },
  { id: 5, type: "보행자 무단 침입", location: "광주TG 1차로", time: "오후 12:55", level: "critical" },
];

export default function AlertList() {
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.titleGroup}>
          <Bell size={18} className={styles.headerIcon} />
          <h3>최근 위험 알림</h3>
        </div>
        <button className={styles.viewAll}>전체 보기</button>
      </div>

      <div className={styles.listContainer}>
        {alertData.map((alert) => (
          <div key={alert.id} className={`${styles.alertItem} ${styles[alert.level]}`}>
            <div className={styles.iconWrapper}>
              <AlertTriangle size={16} />
            </div>
            <div className={styles.info}>
              <div className={styles.topRow}>
                <span className={styles.type}>{alert.type}</span>
                <span className={styles.time}>
                  <Clock size={12} /> {alert.time}
                </span>
              </div>
              <div className={styles.bottomRow}>
                <span className={styles.location}>
                  <MapPin size={12} /> {alert.location}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}