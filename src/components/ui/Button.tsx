import { Link } from 'react-router-dom';

interface ButtonProps {
  text: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'outline-white';
  size?: 'sm' | 'md' | 'lg';
  link?: string;
  onClick?: () => void;
  fullWidth?: boolean;
  icon?: string;
  iconPosition?: 'left' | 'right';
}

const Button = ({ 
  text, 
  variant = 'primary', 
  size = 'md',
  link,
  onClick,
  fullWidth = false,
  icon,
  iconPosition = 'left'
}: ButtonProps) => {
  
  const baseClasses = "inline-flex items-center justify-center font-semibold rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2";
  
  const sizeClasses = {
    sm: "px-4 py-2 text-sm gap-2",
    md: "px-6 py-3 text-base gap-2",
    lg: "px-8 py-4 text-lg gap-3"
  };

  const variantClasses = {
    primary: "bg-blue-600 hover:bg-blue-700 text-white focus:ring-blue-500 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5",
    secondary: "bg-gray-200 hover:bg-gray-300 text-gray-800 focus:ring-gray-500",
    outline: "border-2 border-blue-600 text-blue-600 hover:bg-blue-50 focus:ring-blue-500",
    'outline-white': "border-2 border-white text-white hover:bg-white hover:text-blue-600 focus:ring-white"
  };

  const widthClass = fullWidth ? "w-full" : "";

  const content = (
    <>
      {icon && iconPosition === 'left' && <span className="text-xl">{icon}</span>}
      <span>{text}</span>
      {icon && iconPosition === 'right' && <span className="text-xl">{icon}</span>}
      {!icon && variant === 'primary' && <span className="text-xl ml-1">→</span>}
    </>
  );

  const className = `${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${widthClass}`;

  if (link) {
    if (link.startsWith('http')) {
      return (
        <a 
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className={className}
          onClick={onClick}
        >
          {content}
        </a>
      );
    } else {
      return (
        <Link to={link} className={className} onClick={onClick}>
          {content}
        </Link>
      );
    }
  }

  return (
    <button className={className} onClick={onClick}>
      {content}
    </button>
  );
};

export default Button;