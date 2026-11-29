import React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'emergency' | 'ghost' | 'editorial';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  isExternal?: boolean;
  children: React.ReactNode;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  className?: string;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  href,
  isExternal,
  children,
  icon,
  iconPosition = 'right',
  className = '',
  onClick,
  disabled,
  type = 'button',
  ...rest
}) => {
  const baseStyles = "inline-flex items-center justify-center font-sans font-medium transition-all duration-300 rounded-full focus:outline-none focus:ring-2 focus:ring-electric focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed group";

  const sizeStyles = {
    sm: "text-xs px-4 py-2 gap-1.5",
    md: "text-sm px-6 py-3 gap-2.5",
    lg: "text-base px-8 py-4 gap-3",
  };

  const variantStyles = {
    primary: "bg-electric text-white hover:bg-electric-hover shadow-sm hover:shadow-md hover:-translate-y-0.5",
    secondary: "bg-ink-950 text-white hover:bg-ink-900 hover:text-white shadow-sm hover:-translate-y-0.5",
    outline: "border border-ink-800 text-ink-950 bg-transparent hover:bg-paper-200 hover:border-ink-950",
    emergency: "bg-electric text-white hover:bg-electric-hover shadow-md relative overflow-hidden",
    ghost: "text-ink-950 hover:text-electric hover:bg-paper-200 px-3 py-2",
    editorial: "bg-white text-ink-950 border border-paper-300 hover:border-electric hover:text-electric shadow-sm hover:-translate-y-0.5",
  };

  const combinedClasses = `${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`;

  const content = (
    <>
      {icon && iconPosition === 'left' && (
        <span className="transition-transform duration-300 group-hover:-translate-x-0.5">{icon}</span>
      )}
      <span>{children}</span>
      {icon && iconPosition === 'right' && (
        <span className="transition-transform duration-300 group-hover:translate-x-0.5">{icon}</span>
      )}
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        className={combinedClasses}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
        onClick={onClick as any}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      className={combinedClasses}
      onClick={onClick}
      disabled={disabled}
      {...rest}
    >
      {content}
    </button>
  );
};
