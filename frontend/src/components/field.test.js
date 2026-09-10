import { fireEvent, render, screen } from '@testing-library/react';
import Field from './Field';
import Select from './Select';

describe('Field', () => {
  it('labels its control', () => {
    render(<Field id="type" label="Service type" value="" onChange={() => {}} />);
    expect(screen.getByLabelText('Service type')).toBeInTheDocument();
  });

  it('reports errors with an accessible message', () => {
    render(<Field id="type" label="Service type" value="" onChange={() => {}} error="Required" />);
    const input = screen.getByLabelText('Service type');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByText('Required')).toBeInTheDocument();
  });

  it('renders a textarea for as="textarea" and shows hints otherwise', () => {
    const { container } = render(
      <Field id="desc" label="Description" as="textarea" value="x" onChange={() => {}} hint="Optional" />
    );
    expect(container.querySelector('textarea')).toBeInTheDocument();
    expect(screen.getByText('Optional')).toBeInTheDocument();
  });

  it('forwards typing', () => {
    const onChange = jest.fn();
    render(<Field id="type" label="Service type" value="" onChange={onChange} />);
    fireEvent.change(screen.getByLabelText('Service type'), { target: { value: 'Oil' } });
    expect(onChange).toHaveBeenCalled();
  });
});

describe('Select', () => {
  const options = [
    { value: 'a', label: 'Alpha' },
    { value: 'b', label: 'Beta' },
  ];

  it('renders its options under a label', () => {
    render(<Select id="s" label="Choice" value="a" onChange={() => {}} options={options} />);
    expect(screen.getByLabelText('Choice')).toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'Alpha' })).toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'Beta' })).toBeInTheDocument();
  });

  it('shows a disabled placeholder and errors accessibly', () => {
    render(
      <Select id="s" label="Choice" value="" onChange={() => {}} options={options} placeholder="Pick one" error="Required" />
    );
    expect(screen.getByRole('option', { name: 'Pick one' })).toBeDisabled();
    expect(screen.getByText('Required')).toBeInTheDocument();
  });
});
