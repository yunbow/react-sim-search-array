import { SearchAlgorithm, SearchStep } from '../../../types';
import { linearSearch } from './linearSearch';
import { binarySearch } from './binarySearch';

export const getSearchAlgorithm = (
  algorithm: SearchAlgorithm
): ((data: number[], target: number) => Generator<SearchStep>) => {
  switch (algorithm) {
    case 'linear':
      return linearSearch;
    case 'binary':
      return binarySearch;
    default:
      return linearSearch;
  }
};

export { linearSearch, binarySearch };
