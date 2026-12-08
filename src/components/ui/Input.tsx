import type React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export function Input({ label, error, className = '', id, ...rest }: InputProps) {
  const fieldId = id || (label ? `mc-in-${label.toLowerCase().replace(/\s+/g, '-')}` : undefined);
  return (
    <div className="mc-field">
      {label && (
        <label className="mc-label" htmlFor={fieldId}>
          {label}
        </label>
      )}
      <input
        id={fieldId}
        className={`mc-input ${error ? 'mc-input--error' : ''} ${className}`.trim()}
        {...rest}
      />
      {error && <span className="mc-field-error">{error}</span>}
    </div>
  );
}

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export function Textarea({ label, error, className = '', id, ...rest }: TextareaProps) {
  const fieldId = id || (label ? `mc-ta-${label.toLowerCase().replace(/\s+/g, '-')}` : undefined);
  return (
    <div className="mc-field">
      {label && (
        <label className="mc-label" htmlFor={fieldId}>
          {label}
        </label>
      )}
      <textarea
        id={fieldId}
        className={`mc-textarea ${error ? 'mc-input--error' : ''} ${className}`.trim()}
        {...rest}
      />
      {error && <span className="mc-field-error">{error}</span>}
    </div>
  );
}
