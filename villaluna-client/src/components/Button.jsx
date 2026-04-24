import { Link } from 'react-router-dom';

const variantClasses = {
  primary: 'bg-nu-blue text-white hover:bg-nu-blue-dark border-nu-blue',
  secondary: 'bg-white text-nu-blue hover:bg-nu-blue-light border-nu-blue',
};

const Button = ({
  children,
  to,
  type = 'button',
  variant = 'secondary',
  className = '',
}) => {
  const classes = [
    'inline-flex items-center justify-center rounded-full border-2 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.24em] transition focus:outline-none focus:ring-2 focus:ring-nu-gold focus:ring-offset-2',
    variantClasses[variant] ?? variantClasses.secondary,
    className,
  ]
    .join(' ')
    .trim();

  if (to) {
    return (
      <Link to={to} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes}>
      {children}
    </button>
  );
};

export default Button;

