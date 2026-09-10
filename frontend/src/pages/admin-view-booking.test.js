import { render } from '@testing-library/react';
import AdminViewBooking from './AdminViewBooking';

describe('AdminViewBooking', () => {
  it('stays disabled until the booking API lands', () => {
    const { container } = render(<AdminViewBooking />);
    expect(container).toBeEmptyDOMElement();
  });
});
