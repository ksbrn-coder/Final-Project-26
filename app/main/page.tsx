// app/main/page.tsx
import { AlertList, CCTVView, LogTable, TopStats } from '@/components/dashboard';
import styles from './main.module.css';


export default function MainPage() {
  return (
    <div className={styles.wrapper}>
      <div className={styles.container}>
        
        {/* 1. 상단 통계 위젯 */}
        <div className={styles.topSection}>
          <TopStats />
        </div>

        {/* 2. 중앙 컨텐츠 (CCTV + 알림) */}
        <div className={styles.middleSection}>
          <div className={styles.cctvArea}>
            <CCTVView />
          </div>
          <div className={styles.alertArea}>
            <AlertList />
          </div>
        </div>

        {/* 3. 하단 로그 테이블 */}
        <div className={styles.bottomSection}>
          <LogTable />
        </div>
      </div>
    </div>
  );
}