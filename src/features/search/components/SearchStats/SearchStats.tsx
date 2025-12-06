import { SearchStats as SearchStatsType } from '../../../../types';
import styles from './SearchStats.module.css';

export interface SearchStatsProps {
  stats: SearchStatsType;
  log: string[];
  isCompleted: boolean;
}

export const SearchStats = ({ stats, log, isCompleted }: SearchStatsProps) => {
  return (
    <div className={styles.container}>
      <div className={styles.statsSection}>
        <h3 className={styles.sectionTitle}>統計情報</h3>
        <div className={styles.statsGrid}>
          <div className={styles.statItem}>
            <span className={styles.statLabel}>ステップ数</span>
            <span className={styles.statValue}>{stats.steps}</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statLabel}>比較回数</span>
            <span className={styles.statValue}>{stats.comparisons}</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statLabel}>アクセス回数</span>
            <span className={styles.statValue}>{stats.accesses}</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statLabel}>実行時間</span>
            <span className={styles.statValue}>{stats.elapsedTime}ms</span>
          </div>
        </div>
        {isCompleted && (
          <div className={`${styles.result} ${stats.found ? styles.found : styles.notFound}`}>
            {stats.found ? '✓ 目標値が見つかりました！' : '✗ 目標値は見つかりませんでした'}
          </div>
        )}
      </div>

      <div className={styles.logSection}>
        <h3 className={styles.sectionTitle}>実行ログ</h3>
        <div className={styles.logContainer}>
          {log.length === 0 ? (
            <div className={styles.emptyLog}>ログがありません</div>
          ) : (
            log.map((entry, index) => (
              <div key={index} className={styles.logEntry}>
                <span className={styles.logIndex}>{index + 1}.</span>
                <span className={styles.logText}>{entry}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
