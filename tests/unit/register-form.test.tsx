import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { RegisterForm } from '@/components/auth/register-form';

jest.mock('next/navigation', () => ({ useRouter: () => ({ push: jest.fn(), refresh: jest.fn() }) }));

const fetchMock = jest.fn();

beforeEach(() => {
  jest.clearAllMocks();
  global.fetch = fetchMock as unknown as typeof fetch;
});

async function fill(password: string, repeat: string) {
  await userEvent.type(screen.getByLabelText('Company name'), 'Initech');
  await userEvent.type(screen.getByLabelText('Your name'), 'Ivy Admin');
  await userEvent.type(screen.getByLabelText('Work email'), 'ivy@initech.com');
  await userEvent.type(screen.getByLabelText('Password'), password);
  await userEvent.type(screen.getByLabelText('Repeat password'), repeat);
  await userEvent.click(screen.getByRole('button', { name: 'Create company' }));
}

describe('RegisterForm validation', () => {
  it('requires a password of at least 8 characters', async () => {
    render(<RegisterForm />);
    await fill('short', 'short');

    expect(await screen.findByText('Password must be at least 8 characters')).toBeInTheDocument();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('shows an error when the two passwords differ', async () => {
    render(<RegisterForm />);
    await fill('Password123', 'Different123');

    expect(await screen.findByText('Passwords do not match')).toBeInTheDocument();
    expect(fetchMock).not.toHaveBeenCalled();
  });
});