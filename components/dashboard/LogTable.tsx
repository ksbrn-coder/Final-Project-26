"use client";

import React from 'react';
import { Search, Download, Filter } from 'lucide-react';
import styles from './LogTable.module.css';

const logData = [
  { id: 1, time: "16:46:12", location: "서울TG 진입로 3", type: "오토바이 과속", confidence: "89.1%", status: "미처리" },
  { id: 2, time: "16:45:30", location: "부산TG 2차로", type: "킥보드 진입", confidence: "94.5%", status: "처리완료" },
  { id: 3, time: "16:44:05", location: "대전TG 램프", type: "보행자 감지", confidence: "91.2%", status: "미처리" },
  { id: 4, time: "16:43:12", location: "인천TG 출구", type: "역주행 의심", confidence: "87.8%", status: "확인중" },
];

export default function LogTable() {
  return (
    <div className={styles.container}>
      <div className={styles.tableHeader}>
        <div className={styles.left}>
          <h3>실시간 감지 로그</h3>
          <span className={styles.count}>Total: 1,284</span>
        </div>
        <div className={styles.actions}>
          <div className={styles.searchBox}>
            <Search size={14} />
            <input type="text" placeholder="로그 검색..." />
          </div>
          <button className={styles.iconBtn}><Filter size={16} /></button>
          <button className={styles.iconBtn}><Download size={16} /></button>
        </div>
      </div>

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>감지 시간</th>
              <th>발생 위치</th>
              <th>위험 유형</th>
              <th>신뢰도</th>
              <th>상태</th>
              <th>상세보기</th>
            </tr>
          </thead>
          <tbody>
            {logData.map((log) => (
              <tr key={log.id}>
                <td>{log.time}</td>
                <td>{log.location}</td>
                <td><span className={styles.typeTag}>{log.type}</span></td>
                <td><span className={styles.confText}>{log.confidence}</span></td>
                <td>
                  <span className={`${styles.statusBadge} ${styles[log.status]}`}>
                    {log.status}
                  </span>
                </td>
                <td><button className={styles.detailBtn}>조회</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}