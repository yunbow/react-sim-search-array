import { SearchAlgorithm, DataPattern, SEARCH_ALGORITHMS, DATA_PATTERNS } from '../../../../types';
import { Button } from '../../../../components/Button';
import { Select } from '../../../../components/Select';
import { Input } from '../../../../components/Input';
import { Slider } from '../../../../components/Slider';
import styles from './SearchControls.module.css';

export interface SearchControlsProps {
  algorithm: SearchAlgorithm;
  dataPattern: DataPattern;
  dataSize: number;
  target: number;
  speed: number;
  isRunning: boolean;
  isPaused: boolean;
  onAlgorithmChange: (algorithm: SearchAlgorithm) => void;
  onDataPatternChange: (pattern: DataPattern) => void;
  onDataSizeChange: (size: number) => void;
  onTargetChange: (target: number) => void;
  onSpeedChange: (speed: number) => void;
  onStart: () => void;
  onPause: () => void;
  onReset: () => void;
  onGenerate: () => void;
}

export const SearchControls = ({
  algorithm,
  dataPattern,
  dataSize,
  target,
  speed,
  isRunning,
  isPaused,
  onAlgorithmChange,
  onDataPatternChange,
  onDataSizeChange,
  onTargetChange,
  onSpeedChange,
  onStart,
  onPause,
  onReset,
  onGenerate,
}: SearchControlsProps) => {
  const algorithmOptions = Object.entries(SEARCH_ALGORITHMS).map(([key, value]) => ({
    value: key,
    label: value.name,
  }));

  // アルゴリズムに応じてデータパターンをフィルタリング
  const dataPatternOptions = Object.entries(DATA_PATTERNS)
    .filter(([key]) => {
      // 線形探索の場合はすべてのパターンを表示
      if (algorithm === 'linear') return true;
      // 二分探索の場合は「ランダム」を除外
      return key !== 'random';
    })
    .map(([key, value]) => ({
      value: key,
      label: value,
    }));

  return (
    <div className={styles.container}>
      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>アルゴリズム設定</h3>
        <Select
          label="アルゴリズム"
          options={algorithmOptions}
          value={algorithm}
          onChange={(e) => onAlgorithmChange(e.target.value as SearchAlgorithm)}
          disabled={isRunning}
        />
        <div className={styles.algorithmInfo}>
          <p className={styles.description}>{SEARCH_ALGORITHMS[algorithm].description}</p>
          <div className={styles.complexity}>
            <div className={styles.complexityItem}>
              <span className={styles.complexityLabel}>最悪:</span>
              <span className={styles.complexityValue}>{SEARCH_ALGORITHMS[algorithm].complexity.worst}</span>
            </div>
            <div className={styles.complexityItem}>
              <span className={styles.complexityLabel}>平均:</span>
              <span className={styles.complexityValue}>{SEARCH_ALGORITHMS[algorithm].complexity.average}</span>
            </div>
            <div className={styles.complexityItem}>
              <span className={styles.complexityLabel}>最良:</span>
              <span className={styles.complexityValue}>{SEARCH_ALGORITHMS[algorithm].complexity.best}</span>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>データ設定</h3>
        <Select
          label="データパターン"
          options={dataPatternOptions}
          value={dataPattern}
          onChange={(e) => onDataPatternChange(e.target.value as DataPattern)}
          disabled={isRunning}
        />
        <Input
          label="データサイズ"
          type="number"
          min={5}
          max={200}
          value={dataSize}
          onChange={(e) => onDataSizeChange(Number(e.target.value))}
          disabled={isRunning}
        />
        <Input
          label="目標値"
          type="number"
          value={target}
          onChange={(e) => onTargetChange(Number(e.target.value))}
          disabled={isRunning}
        />
        <Button
          variant="secondary"
          onClick={onGenerate}
          disabled={isRunning}
          className={styles.generateButton}
        >
          データ生成
        </Button>
      </div>

      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>実行制御</h3>
        <div className={styles.controls}>
          <Button
            variant="primary"
            onClick={isRunning ? onPause : onStart}
            disabled={false}
            className={styles.controlButton}
          >
            {isRunning ? '一時停止' : isPaused ? '再開' : '実行'}
          </Button>
          <Button
            variant="destructive"
            onClick={onReset}
            disabled={isRunning}
            className={styles.controlButton}
          >
            リセット
          </Button>
        </div>
        <Slider
          label="アニメーション速度 (ms)"
          min={100}
          max={2000}
          step={100}
          value={speed}
          onChange={(e) => onSpeedChange(Number(e.target.value))}
        />
      </div>
    </div>
  );
};
