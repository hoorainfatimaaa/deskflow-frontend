import type { Metadata } from 'next';
import { forbidden } from 'next/navigation';
import { requireRole } from '@/lib/session';
import { serverApi } from '@/lib/server-api';
import type { ManagedUser, Paginated } from '@/lib/types';
import { UsersTable } from '@/components/admin/users-table';

export const metadata: Metadata = { title: 'Users' };

export default async function AdminUsersPage() {
  const { user, allowed } = await requireRole('admin');

  // Check the role BEFORE calling the API. Non-admins get HTTP 403 and forbidden.tsx.
  if (!allowed) forbidden();

  const users = await serverApi<Paginated<ManagedUser>>('/users?page=1&limit=100');
  return <UsersTable initialUsers={users.data} currentUserId={user.id} />;
}