import '../styles/admin.css';

/* Tiny caps label preceded by an accent square. */
function Eyebrow({ tone = 'dark', children }) {
  return <p className={`tf-eyebrow tf-eyebrow--${tone}`}>{children}</p>;
}

export default Eyebrow;
