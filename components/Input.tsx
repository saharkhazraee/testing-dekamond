
import { forwardRef } from 'react';
import styles from '../styles/Input.module.scss';

type Props = {
  label?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  error?: string;
};

const Input = forwardRef<HTMLInputElement, Props>(
  ({ label, value, onChange, placeholder, error }, ref) => (
    <div className={styles.inputGroup}>
      {label && <label>{label}</label>}
      <input
        ref={ref}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
      />
      {error && <p className={styles.error}>{error}</p>}
    </div>
  )
);

export default Input;
