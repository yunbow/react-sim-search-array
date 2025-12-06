import { SearchStep, SearchElement } from '../../../types';

export function* binarySearch(data: number[], target: number): Generator<SearchStep> {
  const elements: SearchElement[] = data.map((value, index) => ({
    value,
    index,
    state: 'default' as const,
  }));

  let comparisons = 0;
  let accesses = 0;
  let left = 0;
  let right = data.length - 1;

  // 初期状態
  yield {
    elements: [...elements],
    currentIndex: -1,
    comparisons,
    accesses,
    description: `二分探索を開始します。目標値: ${target}`,
    found: false,
    searchRange: { left, right },
  };

  // 二分探索のメインループ
  while (left <= right) {
    // 探索範囲をマーク
    for (let i = 0; i < data.length; i++) {
      if (i >= left && i <= right) {
        if (elements[i].state !== 'visited') {
          elements[i].state = 'range';
        }
      } else if (elements[i].state !== 'visited') {
        elements[i].state = 'skipped';
      }
    }

    yield {
      elements: [...elements],
      currentIndex: -1,
      comparisons,
      accesses,
      description: `探索範囲: [${left}, ${right}]`,
      found: false,
      searchRange: { left, right },
    };

    // 中央のインデックスを計算
    const mid = Math.floor((left + right) / 2);
    elements[mid].state = 'searching';
    accesses++;
    comparisons++;

    yield {
      elements: [...elements],
      currentIndex: mid,
      comparisons,
      accesses,
      description: `中央のインデックス ${mid} の値 ${data[mid]} を確認中...`,
      found: false,
      searchRange: { left, right },
    };

    // 値が一致した場合
    if (data[mid] === target) {
      elements[mid].state = 'found';
      yield {
        elements: [...elements],
        currentIndex: mid,
        comparisons,
        accesses,
        description: `目標値 ${target} が見つかりました！ (インデックス: ${mid})`,
        found: true,
        searchRange: { left, right },
      };
      return;
    }

    // 訪問済みとしてマーク
    elements[mid].state = 'visited';

    // 目標値が中央値より小さい場合、左半分を探索
    if (data[mid] > target) {
      right = mid - 1;
      yield {
        elements: [...elements],
        currentIndex: mid,
        comparisons,
        accesses,
        description: `${data[mid]} > ${target} なので、左半分を探索します。`,
        found: false,
        searchRange: { left, right },
      };
    }
    // 目標値が中央値より大きい場合、右半分を探索
    else {
      left = mid + 1;
      yield {
        elements: [...elements],
        currentIndex: mid,
        comparisons,
        accesses,
        description: `${data[mid]} < ${target} なので、右半分を探索します。`,
        found: false,
        searchRange: { left, right },
      };
    }
  }

  // 見つからなかった場合
  yield {
    elements: [...elements],
    currentIndex: -1,
    comparisons,
    accesses,
    description: `目標値 ${target} は配列内に存在しませんでした。`,
    found: false,
    searchRange: { left, right },
  };
}
