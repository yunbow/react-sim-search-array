import { SearchStep, SearchElement } from '../../../types';

export function* linearSearch(data: number[], target: number): Generator<SearchStep> {
  const elements: SearchElement[] = data.map((value, index) => ({
    value,
    index,
    state: 'default' as const,
  }));

  let comparisons = 0;
  let accesses = 0;

  // 初期状態
  yield {
    elements: [...elements],
    currentIndex: -1,
    comparisons,
    accesses,
    description: `線形探索を開始します。目標値: ${target}`,
    found: false,
  };

  // 線形探索のメインループ
  for (let i = 0; i < data.length; i++) {
    // 現在の要素を探索中にマーク
    elements[i].state = 'searching';
    accesses++;
    comparisons++;

    yield {
      elements: [...elements],
      currentIndex: i,
      comparisons,
      accesses,
      description: `インデックス ${i} の値 ${data[i]} を確認中...`,
      found: false,
    };

    // 値が一致した場合
    if (data[i] === target) {
      elements[i].state = 'found';
      yield {
        elements: [...elements],
        currentIndex: i,
        comparisons,
        accesses,
        description: `目標値 ${target} が見つかりました！ (インデックス: ${i})`,
        found: true,
      };
      return;
    }

    // 一致しなかった場合は訪問済みにマーク
    elements[i].state = 'visited';
  }

  // 見つからなかった場合
  yield {
    elements: [...elements],
    currentIndex: -1,
    comparisons,
    accesses,
    description: `目標値 ${target} は配列内に存在しませんでした。`,
    found: false,
  };
}
