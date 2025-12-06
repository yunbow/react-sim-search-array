import { useState, useRef, useCallback } from 'react';
import {
  SearchAlgorithm,
  DataPattern,
  SearchElement,
  SearchStats,
  SearchStep,
  DEFAULT_DATA_SIZE,
  DEFAULT_SPEED,
} from '../../../types';
import { generateArray, sortArrayIfNeeded } from '../utils/arrayGenerator';
import { getSearchAlgorithm } from '../algorithms';

export interface UseSearchSimulatorProps {
  initialAlgorithm?: SearchAlgorithm;
  initialPattern?: DataPattern;
  initialSize?: number;
}

export const useSearchSimulator = ({
  initialAlgorithm = 'linear',
  initialPattern = 'random',
  initialSize = DEFAULT_DATA_SIZE,
}: UseSearchSimulatorProps = {}) => {
  const [algorithm, setAlgorithm] = useState<SearchAlgorithm>(initialAlgorithm);
  const [dataPattern, setDataPattern] = useState<DataPattern>(initialPattern);
  const [dataSize, setDataSize] = useState<number>(initialSize);
  const [speed, setSpeed] = useState<number>(DEFAULT_SPEED);
  const [target, setTarget] = useState<number>(0);

  const [elements, setElements] = useState<SearchElement[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(-1);
  const [searchRange, setSearchRange] = useState<{ left: number; right: number } | undefined>();

  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [isCompleted, setIsCompleted] = useState<boolean>(false);

  const [stats, setStats] = useState<SearchStats>({
    comparisons: 0,
    accesses: 0,
    elapsedTime: 0,
    steps: 0,
    found: false,
  });

  const [log, setLog] = useState<string[]>([]);

  const generatorRef = useRef<Generator<SearchStep> | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef<number>(0);
  const pausedTimeRef = useRef<number>(0);

  // データ生成
  const generateData = useCallback(() => {
    const { data: rawData, target: newTarget } = generateArray(dataSize, dataPattern);
    const processedData = sortArrayIfNeeded(rawData, algorithm);

    const newElements: SearchElement[] = processedData.map((value, index) => ({
      value,
      index,
      state: 'default',
    }));

    setElements(newElements);
    setTarget(newTarget);
    setCurrentIndex(-1);
    setSearchRange(undefined);
    setIsCompleted(false);
    setStats({
      comparisons: 0,
      accesses: 0,
      elapsedTime: 0,
      steps: 0,
      found: false,
    });
    setLog([]);

    return { data: rawData, target: newTarget };
  }, [dataSize, dataPattern, algorithm]);

  // ステップ実行
  const executeStep = useCallback(() => {
    if (!generatorRef.current) return;

    const result = generatorRef.current.next();

    if (result.done) {
      setIsRunning(false);
      setIsCompleted(true);
      const elapsedTime = Date.now() - startTimeRef.current - pausedTimeRef.current;
      setStats(prev => ({ ...prev, elapsedTime }));
      return;
    }

    const step = result.value;
    setElements(step.elements);
    setCurrentIndex(step.currentIndex);
    setSearchRange(step.searchRange);
    setStats({
      comparisons: step.comparisons,
      accesses: step.accesses,
      elapsedTime: Date.now() - startTimeRef.current - pausedTimeRef.current,
      steps: stats.steps + 1,
      found: step.found,
    });
    setLog(prev => [...prev, step.description]);

    if (step.found || result.done) {
      setIsRunning(false);
      setIsCompleted(true);
    } else if (!isPaused) {
      timeoutRef.current = setTimeout(executeStep, speed);
    }
  }, [speed, isPaused, stats.steps]);

  // 実行開始
  const start = useCallback(() => {
    if (isRunning || elements.length === 0) return;

    if (!isPaused) {
      // 新規実行
      const data = elements.map(el => el.value);
      const searchFn = getSearchAlgorithm(algorithm);
      generatorRef.current = searchFn(data, target);
      startTimeRef.current = Date.now();
      pausedTimeRef.current = 0;
    } else {
      // 再開
      const pausedDuration = Date.now() - pausedTimeRef.current;
      pausedTimeRef.current = pausedDuration;
    }

    setIsRunning(true);
    setIsPaused(false);
    executeStep();
  }, [isRunning, isPaused, elements, algorithm, target, executeStep]);

  // 一時停止
  const pause = useCallback(() => {
    if (!isRunning) return;

    setIsRunning(false);
    setIsPaused(true);
    pausedTimeRef.current = Date.now();

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, [isRunning]);

  // リセット
  const reset = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }

    generatorRef.current = null;
    setIsRunning(false);
    setIsPaused(false);

    generateData();
  }, [generateData]);

  // アルゴリズム変更
  const changeAlgorithm = useCallback((newAlgorithm: SearchAlgorithm) => {
    setAlgorithm(newAlgorithm);
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setIsRunning(false);
    setIsPaused(false);
  }, []);

  // データパターン変更
  const changeDataPattern = useCallback((newPattern: DataPattern) => {
    setDataPattern(newPattern);
  }, []);

  // データサイズ変更
  const changeDataSize = useCallback((newSize: number) => {
    setDataSize(newSize);
  }, []);

  // 速度変更
  const changeSpeed = useCallback((newSpeed: number) => {
    setSpeed(newSpeed);
  }, []);

  // 目標値変更
  const changeTarget = useCallback((newTarget: number) => {
    setTarget(newTarget);
  }, []);

  // データ直接設定（比較モード用）
  const setData = useCallback((data: number[], newTarget: number) => {
    // 比較モードでは既にソート済みデータが渡されるのでそのまま使用
    const newElements: SearchElement[] = data.map((value, index) => ({
      value,
      index,
      state: 'default',
    }));

    setElements(newElements);
    setTarget(newTarget);
    setCurrentIndex(-1);
    setSearchRange(undefined);
    setIsCompleted(false);
    setStats({
      comparisons: 0,
      accesses: 0,
      elapsedTime: 0,
      steps: 0,
      found: false,
    });
    setLog([]);
  }, []);

  return {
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
    setData,
    changeAlgorithm,
    changeDataPattern,
    changeDataSize,
    changeSpeed,
    changeTarget,
  };
};
