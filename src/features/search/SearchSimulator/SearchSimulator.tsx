import { useEffect } from 'react';
import { SearchAlgorithm, DataPattern } from '../../../types';
import { useSearchSimulator } from '../hooks/useSearchSimulator';
import { ArrayVisualization } from '../components/ArrayVisualization';
import { SearchControls } from '../components/SearchControls';
import { SearchStats } from '../components/SearchStats';
import styles from './SearchSimulator.module.css';

export interface SearchSimulatorProps {
  initialAlgorithm?: SearchAlgorithm;
  initialPattern?: DataPattern;
  initialSize?: number;
}

export const SearchSimulator = ({
  initialAlgorithm = 'linear',
  initialPattern = 'sorted-sequential',
  initialSize = 20,
}: SearchSimulatorProps) => {
  const {
    algorithm,
    dataPattern,
    dataSize,
    speed,
    target,
    elements,
    currentIndex,
    searchRange,
    isRunning,
    isPaused,
    isCompleted,
    stats,
    log,
    start,
    pause,
    reset,
    generateData,
    changeAlgorithm,
    changeDataPattern,
    changeDataSize,
    changeSpeed,
    changeTarget,
  } = useSearchSimulator({
    initialAlgorithm,
    initialPattern,
    initialSize,
  });

  useEffect(() => {
    generateData();
  }, []);

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>配列探索アルゴリズム シミュレーター</h1>
        <p className={styles.subtitle}>
          配列探索アルゴリズムの動作を視覚的に理解できるツールです
        </p>
      </div>

      <div className={styles.content}>
        <div className={styles.leftColumn}>
          <ArrayVisualization
            elements={elements}
            currentIndex={currentIndex}
            searchRange={searchRange}
          />
          <SearchStats stats={stats} log={log} isCompleted={isCompleted} />
        </div>

        <div className={styles.rightColumn}>
          <SearchControls
            algorithm={algorithm}
            dataPattern={dataPattern}
            dataSize={dataSize}
            target={target}
            speed={speed}
            isRunning={isRunning}
            isPaused={isPaused}
            onAlgorithmChange={changeAlgorithm}
            onDataPatternChange={changeDataPattern}
            onDataSizeChange={changeDataSize}
            onTargetChange={changeTarget}
            onSpeedChange={changeSpeed}
            onStart={start}
            onPause={pause}
            onReset={reset}
            onGenerate={generateData}
          />
        </div>
      </div>
    </div>
  );
};
