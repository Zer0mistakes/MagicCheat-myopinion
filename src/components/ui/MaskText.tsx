import type React from 'react';

interface MaskTextProps {
  children: React.ReactNode;
  as?: 'h1' | 'h2' | 'h3' | 'div' | 'span';
  delay?: number;
  className?: string;
  style?: React.CSSProperties;
}

export function MaskText({
  children,
  as: Tag = 'div',
  delay = 50,
  className = '',
  style,
}: MaskTextProps) {
  return (
    <Tag className={`mc-mask-line ${className}`.trim()} style={style}>
      <span
        className="mc-mask-inner"
        style={{ animationDelay: `${delay}ms` }}
      >
        {children}
      </span>
    </Tag>
  );
}
