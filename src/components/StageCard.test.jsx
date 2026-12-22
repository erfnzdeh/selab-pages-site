import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import StageCard from './StageCard.jsx';

describe('StageCard', () => {
  it('shows the title, the job name and the description', () => {
    render(<StageCard job="lint" title="کیفیت کد">توضیح</StageCard>);

    expect(screen.getByRole('heading', { name: 'کیفیت کد lint' })).toBeVisible();
    expect(screen.getByText('توضیح')).toBeVisible();
  });

  it('lists the jobs it waits for', () => {
    render(<StageCard job="build" title="ساخت" needs={['lint', 'test-backend']}>x</StageCard>);

    expect(screen.getByText('lint, test-backend')).toBeVisible();
  });

  it('says so when it waits for nothing', () => {
    render(<StageCard job="lint" title="کیفیت کد">x</StageCard>);

    expect(screen.getByText('منتظر کاری نمی‌ماند')).toBeVisible();
  });
});
