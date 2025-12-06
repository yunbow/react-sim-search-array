import { InputHTMLAttributes } from 'react';
import styles from './Slider.module.css';

export interface SliderProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
  showValue?: boolean;
}

export const Slider = ({
  label,
  showValue = true,
  value,
  className,
  id,
  ...props
}: SliderProps) => {
  const sliderId = id || label?.toLowerCase().replace(/\s+/g, '-');

  return (
    <div className={styles.container}>
      <div className={styles.labelContainer}>
        {label && (
          <label htmlFor={sliderId} className={styles.label}>
            {label}
          </label>
        )}
        {showValue && <span className={styles.value}>{value}</span>}
      </div>
      <input
        id={sliderId}
        type="range"
        value={value}
        className={`${styles.slider} ${className || ''}`}
        {...props}
      />
    </div>
  );
};
