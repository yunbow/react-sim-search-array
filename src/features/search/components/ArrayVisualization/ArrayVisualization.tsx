import { SearchElement, ELEMENT_STATE_COLORS } from '../../../../types';
import styles from './ArrayVisualization.module.css';

export interface ArrayVisualizationProps {
  elements: SearchElement[];
  currentIndex?: number;
  searchRange?: { left: number; right: number };
}

export const ArrayVisualization = ({
  elements,
  currentIndex = -1,
  searchRange,
}: ArrayVisualizationProps) => {
  if (elements.length === 0) {
    return (
      <div className={styles.container}>
        <div className={styles.empty}>データがありません</div>
      </div>
    );
  }

  const maxValue = Math.max(...elements.map(el => el.value));

  return (
    <div className={styles.container}>
      <div className={styles.arrayContainer}>
        {elements.map((element, idx) => {
          const height = (element.value / maxValue) * 100;
          const color = ELEMENT_STATE_COLORS[element.state];
          const isCurrent = idx === currentIndex;

          return (
            <div key={idx} className={styles.elementWrapper}>
              <div
                className={`${styles.bar} ${isCurrent ? styles.current : ''}`}
                style={{
                  height: `${height}%`,
                  backgroundColor: color,
                }}
              >
                <span className={styles.value}>{element.value}</span>
              </div>
              <div className={styles.index}>{idx}</div>
              {searchRange && (idx === searchRange.left || idx === searchRange.right) && (
                <div className={styles.rangeMarker}>
                  {idx === searchRange.left ? 'L' : 'R'}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
