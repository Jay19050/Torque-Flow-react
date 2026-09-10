import '../styles/admin.css';

/* Light content band. Accepts (and ignores) the v1 tone/width props so
   ported pages keep working verbatim. */
function Section({ tone, width, className = '', children, ...rest }) {
  const classes = ['tf-section', className].filter(Boolean).join(' ');

  return (
    <section className={classes} {...rest}>
      <div className="tf-section__inner">{children}</div>
    </section>
  );
}

export default Section;
