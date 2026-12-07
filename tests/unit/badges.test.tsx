import { render, screen } from '@testing-library/react';
import { PriorityBadge, StatusBadge } from '@/components/ui/badges';

describe('badges', () => {
  it('shows a readable label for a status', () => {
    render(<StatusBadge status="in_progress" />);
    expect(screen.getByText('In progress')).toBeInTheDocument();
  });

  it('shows the priority label', () => {
    render(<PriorityBadge priority="high" />);
    expect(screen.getByText('High')).toBeInTheDocument();
  });
});