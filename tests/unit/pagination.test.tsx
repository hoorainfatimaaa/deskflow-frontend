import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Pagination } from '@/components/ui/pagination';

describe('Pagination', () => {
  it('disables Previous on the first page and moves forward', async () => {
    const onPageChange = jest.fn();
    render(<Pagination page={1} totalPages={3} total={10} onPageChange={onPageChange} />);

    expect(screen.getByText('Page 1 of 3 (10 tickets)')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Previous' })).toBeDisabled();

    await userEvent.click(screen.getByRole('button', { name: 'Next' }));
    expect(onPageChange).toHaveBeenCalledWith(2);
  });

  it('disables Next on the last page', () => {
    render(<Pagination page={3} totalPages={3} total={10} onPageChange={jest.fn()} />);
    expect(screen.getByRole('button', { name: 'Next' })).toBeDisabled();
  });
});