import '../styles/sections.css';

/* Infinite logo-wall-style marquee of work cards. The track renders the set
   twice and slides -50% for a seamless loop; the duplicate half is hidden
   from assistive tech. Empty set renders nothing — never broken images. */
function Marquee({ items = [], label = 'Our work in motion' }) {
  if (!items || items.length === 0) return null;

  const renderCard = (item, hidden) => (
    <figure
      key={`${item.src}-${item.shape || 'plain'}-${hidden ? 'b' : 'a'}`}
      className={`tf-marquee__card${item.shape ? ` tf-marquee__card--${item.shape}` : ''}`}
      aria-hidden={hidden ? 'true' : undefined}
    >
      <img
        src={item.src}
        alt={hidden ? '' : item.alt}
        loading="lazy"
        style={item.position ? { objectPosition: item.position } : undefined}
      />
    </figure>
  );

  return (
    <section className="tf-marquee" aria-label={label}>
      <div className="tf-marquee__viewport">
        <div className="tf-marquee__track">
          {items.map((item) => renderCard(item, false))}
          {items.map((item) => renderCard(item, true))}
        </div>
      </div>
    </section>
  );
}

export default Marquee;
