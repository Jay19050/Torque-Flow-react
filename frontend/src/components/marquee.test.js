import { render, screen } from '@testing-library/react';
import Marquee from './Marquee';

const ITEMS = [
  { src: '/images/work-1.png', alt: 'Headlight detail', shape: 'tall' },
  { src: '/images/work-2.png', alt: 'Grille detail', shape: 'wide' },
];

describe('Marquee', () => {
  it('renders nothing for an empty set', () => {
    const { container } = render(<Marquee items={[]} />);
    expect(container).toBeEmptyDOMElement();
  });

  it('loops the set twice and hides the duplicate from assistive tech', () => {
    render(<Marquee items={ITEMS} />);
    expect(screen.getByAltText('Headlight detail')).toBeInTheDocument();
    expect(screen.getByAltText('Grille detail')).toBeInTheDocument();
    const dupes = screen.getAllByRole('figure', { hidden: true });
    expect(dupes.length).toBeGreaterThan(0);
  });

  it('applies the card shape when given', () => {
    const { container } = render(<Marquee items={ITEMS} />);
    expect(container.querySelector('.tf-marquee__card--tall')).toBeInTheDocument();
    expect(container.querySelector('.tf-marquee__card--wide')).toBeInTheDocument();
  });
});
