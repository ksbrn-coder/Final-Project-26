"use client";

import React, { useState } from 'react';
import { Maximize2, Settings, Video, VideoOff, ChevronLeft, ChevronRight } from 'lucide-react';
import styles from './CCTVView.module.css';

export default function CCTVView() {
  const [isLive, setIsLive] = useState(true);

  // 샘플 카메라 목록
  const cameras = [
    { id: 1, name: "서울TG 진입로 3", thumbnail: "/thumb1.jpg" },
    { id: 2, name: "부산TG 2차로", thumbnail: "/thumb2.jpg" },
    { id: 3, name: "대전TG 진입램프", thumbnail: "/thumb3.jpg" },
    { id: 4, name: "인천TG 출구", thumbnail: "/thumb4.jpg" },
  ];

  return (
    <div className={styles.container}>
      {/* 상단 헤더 영역 */}
      <div className={styles.viewHeader}>
        <div className={styles.titleGroup}>
          <Video size={18} className={styles.icon} />
          <h3>실시간 CCTV</h3>
          <span className={styles.liveBadge}>● LIVE</span>
          <span className={styles.locationName}>서울TG 진입로 3</span>
        </div>
        <div className={styles.controls}>
          <button title="설정"><Settings size={18} /></button>
          <button title="전체화면"><Maximize2 size={18} /></button>
        </div>
      </div>

      {/* 메인 영상 영역 */}
      <div className={styles.videoWrapper}>
        {/* 실제 개발 시에는 여기에 <video> 태그나 RTSP 스트리밍 캔버스가 들어갑니다 */}
        <div className={styles.videoPlaceholder}>
          <div className={styles.detectionOverlay}>
            <div className={styles.boundingBox} style={{ top: '40%', left: '30%', width: '120px', height: '160px' }}>
              <span className={styles.label}>오토바이 89.1%</span>
            </div>
          </div>
          <p>영상 스트리밍을 연결 중입니다...</p>
        </div>
        
        {/* 영상 하단 정보 바 */}
        <div className={styles.videoStatus}>
          <span>24 FPS</span>
          <span>AI 감지 중</span>
          <span className={styles.statusGreen}>연결 상태: 정상</span>
        </div>
      </div>

      {/* 하단 카메라 전환 슬라이더 */}
      <div className={styles.cameraSlider}>
        <button className={styles.slideBtn}><ChevronLeft size={20} /></button>
        <div className={styles.thumbList}>
          {cameras.map((cam) => (
            <div key={cam.id} className={`${styles.thumbItem} ${cam.id === 1 ? styles.active : ''}`}>
              <div className={styles.thumbRect}></div>
              <span>{cam.name}</span>
            </div>
          ))}
        </div>
        <button className={styles.slideBtn}><ChevronRight size={20} /></button>
      </div>
    </div>
  );
}