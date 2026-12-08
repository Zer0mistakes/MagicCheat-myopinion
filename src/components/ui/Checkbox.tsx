import { Check } from 'lucide-react';

interface CheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
}

export function Checkbox({ checked, onChange, label }: CheckboxProps) {
  return (
    <label className="mc-checkbox-wrap">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        style={{ position: 'absolute', opacity: 0, pointerEvents: 'none' }}
      />
      <span className={`mc-checkbox-box ${checked ? 'is-checked' : ''}`}>
        {checked && <Check size={14} strokeWidth={3} />}
      </span>
      <span>{label}</span>
    </label>
  );
}
