import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Checklist from './Checklist.jsx';

describe('Checklist', () => {
  it('counts ticked items, in Persian digits', () => {
    render(<Checklist title="فهرست" items={['الف', 'ب']} />);
    expect(screen.getByRole('status')).toHaveTextContent('۰ از ۲ انجام شد');

    fireEvent.click(screen.getByLabelText('الف'));
    expect(screen.getByLabelText('الف')).toBeChecked();
    expect(screen.getByRole('status')).toHaveTextContent('۱ از ۲ انجام شد');
  });

  it('unticks an item and notices when all are done', () => {
    render(<Checklist title="فهرست" items={['الف', 'ب']} />);
    fireEvent.click(screen.getByLabelText('الف'));
    fireEvent.click(screen.getByLabelText('ب'));
    expect(screen.getByRole('status')).toHaveTextContent('همه انجام شد');

    fireEvent.click(screen.getByLabelText('ب'));
    expect(screen.getByRole('status')).toHaveTextContent('۱ از ۲ انجام شد');
  });
});
