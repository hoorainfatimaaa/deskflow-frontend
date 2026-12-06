import { forwardAuth } from '@/lib/auth-handlers';

export async function POST(req: Request) {
  return forwardAuth('/auth/login', req);
}