import { Link } from 'react-router-dom';
import '../styles/admin.css';

function Button({
  variant = 'primary',
  size,
  to,
  href,
  type = 'button',
  className = '',
  children,
  ...rest
}) {
  const classes = [
    'tf-btn',
    `tf-btn--${variant}`,
    size === 'sm' ? 'tf-btn--sm' : '',
    className,
  ].filter(Boolean).join(' ');

  if (to) {
    return <Link to={to} className={classes} {...rest}>{children}</Link>;
  }

  if (href) {
    return <a href={href} className={classes} {...rest}>{children}</a>;
  }

  return <button type={type} className={classes} {...rest}>{children}</button>;
}

export default Button;
