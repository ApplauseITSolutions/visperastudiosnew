const Button = ({ 
  children, 
  onClick, 
  variant = 'primary', 
  size = 'medium',
  disabled = false,
  type = 'button',
  className = '',
  icon = null,
  to = null
}) => {
  // Base button styles - rectangular with slight rounding
  const baseStyles = 'inline-flex items-center justify-center gap-2 font-semibold text-center rounded-lg border-none cursor-pointer transition-all duration-300 whitespace-nowrap relative overflow-hidden';

  // Variant styles
  const variants = {
    primary: 'bg-gradient-to-r from-[#8E44AD] to-[#431C53] text-white shadow-lg shadow-[#431C53]/40 hover:shadow-xl hover:shadow-[#431C53]/50 hover:-translate-y-0.5 active:translate-y-0',
    secondary: 'bg-black text-white shadow-lg shadow-black/20 hover:bg-gray-800 hover:shadow-xl hover:shadow-black/30 hover:-translate-y-0.5',
    outline: 'bg-transparent text-black border-2 border-black hover:bg-black hover:text-white hover:-translate-y-0.5',
    'outline-white': 'bg-transparent text-white border-2 border-white hover:bg-white hover:text-black',
    ghost: 'bg-white/10 text-black backdrop-blur-md hover:bg-white/20 hover:-translate-y-0.5',
  };

  // Size styles with proper padding
  const sizes = {
  small: 'px-8 py-3 text-sm',
  medium: 'px-14 py-5 text-base',
  large: 'px-20 py-6 text-lg',
};
  // Disabled styles
  const disabledStyles = 'opacity-50 cursor-not-allowed pointer-events-none';

  // Combine all classes
  const buttonClasses = `
    ${baseStyles}
    ${variants[variant] || variants.primary}
    ${sizes[size] || sizes.medium}
    ${disabled ? disabledStyles : ''}
    ${className}
  `.trim().replace(/\s+/g, ' ');

  const handleClick = (e) => {
    if (disabled) {
      e.preventDefault();
      return;
    }
    if (onClick) {
      onClick(e);
    }
  };

  const content = (
    <>
      {icon && <span className="relative z-10 flex items-center">{icon}</span>}
      <span className="relative z-10">{children}</span>
    </>
  );

  if (to) {
    return (
      <a 
        href={to} 
        className={buttonClasses}
        onClick={handleClick}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      className={buttonClasses}
      onClick={handleClick}
      disabled={disabled}
    >
      {content}
    </button>
  );
};

export default Button;
