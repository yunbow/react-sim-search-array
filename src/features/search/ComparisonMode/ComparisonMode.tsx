import { useEffect, useState } from 'react';
import { SearchAlgorithm, DataPattern } from '../../../types';
import { useSearchSimulator } from '../hooks/useSearchSimulator';
import { ArrayVisualization } from '../components/ArrayVisualization';
import { SearchStats } from '../components/SearchStats';
import { Button } from '../../../components/Button';
import { Select } from '../../../components/Select';
import { Input } from '../../../components/Input';
import { Slider } from '../../../components/Slider';
import { SEARCH_ALGORITHMS, DATA_PATTERNS } from '../../../types';
import { generateArray } from '../utils/arrayGenerator';
import styles from './ComparisonMode.module.css';

export const ComparisonMode = () => {
  const [sharedDataSize, setSharedDataSize] = useState(20);
  const [sharedDataPattern, setSharedDataPattern] = useState<DataPattern>('sorted-sequential');
  const [sharedSpeed, setSharedSpeed] = useState(500);
  const [sharedTarget, setSharedTarget] = useState(0);

  const simulatorLeft = useSearchSimulator({
    initialAlgorithm: 'linear',
    initialPattern: 'random', // ダミー値（使用しない）
    initialSize: sharedDataSize,
  });

  const simulatorRight = useSearchSimulator({
    initialAlgorithm: 'binary',
    initialPattern: 'random', // ダミー値（使用しない）
    initialSize: sharedDataSize,
  });

  // 共通データを生成して両方に適用
  const handleGenerateData = () => {
    // 比較モードでは独自にデータを生成
    const { data, target } = generateArray(sharedDataSize, sharedDataPattern);

    setSharedTarget(target);

    // 両方に同じデータを設定
    simulatorLeft.setData(data, target);
    simulatorRight.setData(data, target);
  };

  // 初回マウント時のデータ生成
  useEffect(() => {
    handleGenerateData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // データパターンまたはサイズが変更されたときに同じデータを再生成
  useEffect(() => {
    handleGenerateData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sharedDataPattern, sharedDataSize]);

  // 両方同時に実行
  const handleStartBoth = () => {
    simulatorLeft.start();
    simulatorRight.start();
  };

  // 両方一時停止
  const handlePauseBoth = () => {
    simulatorLeft.pause();
    simulatorRight.pause();
  };

  // 両方リセット
  const handleResetBoth = () => {
    // 実行中の場合は停止
    simulatorLeft.pause();
    simulatorRight.pause();

    // 同じデータで再生成
    handleGenerateData();
  };

  const algorithmOptions = Object.entries(SEARCH_ALGORITHMS).map(([key, value]) => ({
    value: key,
    label: value.name,
  }));

  // 比較モードでは「ランダム」を除外
  const dataPatternOptions = Object.entries(DATA_PATTERNS)
    .filter(([key]) => key !== 'random')
    .map(([key, value]) => ({
      value: key,
      label: value,
    }));

  const isAnyRunning = simulatorLeft.isRunning || simulatorRight.isRunning;
  const isAnyPaused = simulatorLeft.isPaused || simulatorRight.isPaused;

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>比較モード</h1>
        <p className={styles.subtitle}>
          2つの探索アルゴリズムを同一データで同時に実行して比較できます
        </p>
      </div>

      <div className={styles.controls}>
        <div className={styles.controlsGrid}>
          <Select
            label="データパターン"
            options={dataPatternOptions}
            value={sharedDataPattern}
            onChange={(e) => setSharedDataPattern(e.target.value as DataPattern)}
            disabled={isAnyRunning}
          />
          <Input
            label="データサイズ"
            type="number"
            min={5}
            max={200}
            value={sharedDataSize}
            onChange={(e) => setSharedDataSize(Number(e.target.value))}
            disabled={isAnyRunning}
          />
          <Input
            label="目標値"
            type="number"
            value={sharedTarget}
            onChange={(e) => {
              setSharedTarget(Number(e.target.value));
              simulatorLeft.changeTarget(Number(e.target.value));
              simulatorRight.changeTarget(Number(e.target.value));
            }}
            disabled={isAnyRunning}
          />
        </div>

        <div className={styles.buttonGroup}>
          <Button
            variant="primary"
            onClick={isAnyRunning ? handlePauseBoth : handleStartBoth}
          >
            {isAnyRunning ? '一時停止' : isAnyPaused ? '再開' : '両方実行'}
          </Button>
          <Button variant="destructive" onClick={handleResetBoth} disabled={isAnyRunning}>
            リセット
          </Button>
          <Button variant="secondary" onClick={handleGenerateData} disabled={isAnyRunning}>
            データ生成
          </Button>
        </div>

        <Slider
          label="アニメーション速度 (ms)"
          min={100}
          max={2000}
          step={100}
          value={sharedSpeed}
          onChange={(e) => {
            const newSpeed = Number(e.target.value);
            setSharedSpeed(newSpeed);
            simulatorLeft.changeSpeed(newSpeed);
            simulatorRight.changeSpeed(newSpeed);
          }}
        />
      </div>

      <div className={styles.comparison}>
        <div className={styles.simulatorPanel}>
          <div className={styles.panelHeader}>
            <Select
              options={algorithmOptions}
              value={simulatorLeft.algorithm}
              onChange={(e) => simulatorLeft.changeAlgorithm(e.target.value as SearchAlgorithm)}
              disabled={isAnyRunning}
            />
            <div className={styles.algorithmInfo}>
              <p className={styles.description}>
                {SEARCH_ALGORITHMS[simulatorLeft.algorithm].description}
              </p>
              <div className={styles.complexity}>
                <span>最悪: {SEARCH_ALGORITHMS[simulatorLeft.algorithm].complexity.worst}</span>
                <span>平均: {SEARCH_ALGORITHMS[simulatorLeft.algorithm].complexity.average}</span>
                <span>最良: {SEARCH_ALGORITHMS[simulatorLeft.algorithm].complexity.best}</span>
              </div>
            </div>
          </div>
          <ArrayVisualization
            elements={simulatorLeft.elements}
            currentIndex={simulatorLeft.currentIndex}
            searchRange={simulatorLeft.searchRange}
          />
          <SearchStats
            stats={simulatorLeft.stats}
            log={simulatorLeft.log}
            isCompleted={simulatorLeft.isCompleted}
          />
        </div>

        <div className={styles.simulatorPanel}>
          <div className={styles.panelHeader}>
            <Select
              options={algorithmOptions}
              value={simulatorRight.algorithm}
              onChange={(e) => simulatorRight.changeAlgorithm(e.target.value as SearchAlgorithm)}
              disabled={isAnyRunning}
            />
            <div className={styles.algorithmInfo}>
              <p className={styles.description}>
                {SEARCH_ALGORITHMS[simulatorRight.algorithm].description}
              </p>
              <div className={styles.complexity}>
                <span>最悪: {SEARCH_ALGORITHMS[simulatorRight.algorithm].complexity.worst}</span>
                <span>平均: {SEARCH_ALGORITHMS[simulatorRight.algorithm].complexity.average}</span>
                <span>最良: {SEARCH_ALGORITHMS[simulatorRight.algorithm].complexity.best}</span>
              </div>
            </div>
          </div>
          <ArrayVisualization
            elements={simulatorRight.elements}
            currentIndex={simulatorRight.currentIndex}
            searchRange={simulatorRight.searchRange}
          />
          <SearchStats
            stats={simulatorRight.stats}
            log={simulatorRight.log}
            isCompleted={simulatorRight.isCompleted}
          />
        </div>
      </div>
    </div>
  );
};
