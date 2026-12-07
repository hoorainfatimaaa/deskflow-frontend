'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { ApiError, apiFetch } from '@/lib/api-client';
import { formatDate } from '@/lib/format';
import type { ManagedUser, Role } from '@/lib/types';
import { inputBase } from '@/components/ui/styles';

const ROLES: Role[] = ['admin', 'agent', 'customer'];

export function UsersTable({ initialUsers, currentUserId }: { initialUsers: ManagedUser[]; currentUserId: string }) {
  const queryClient = useQueryClient();

  const { data: users } = useQuery({
    queryKey: ['users'],
    queryFn: async () => (await apiFetch<{ data: ManagedUser[] }>('/users?page=1&limit=100')).data,
    initialData: initialUsers,
  });

  const roleMutation = useMutation({
    mutationFn: ({ id, role }: { id: string; role: Role }) =>
      apiFetch(`/users/${id}/role`, { method: 'PATCH', body: JSON.stringify({ role }) }),
    onSuccess: (_data, vars) => toast.success(`Role changed to ${vars.role}`),
    onError: (err) => toast.error(err instanceof ApiError ? err.message : 'Could not change the role'),
    onSettled: () => queryClient.invalidateQueries({ queryKey: ['users'] }), // also resets the select after an error
  });

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold">Users</h1>
        <p className="text-slate-600 dark:text-slate-300">Manage the people in your company and their roles.</p>
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
        <table className="w-full text-left text-sm">
          <caption className="sr-only">Users of your company</caption>
          <thead className="bg-slate-50 text-xs uppercase text-slate-600 dark:bg-slate-900 dark:text-slate-400">
            <tr>
              <th scope="col" className="px-4 py-3">Name</th>
              <th scope="col" className="px-4 py-3">Email</th>
              <th scope="col" className="px-4 py-3">Role</th>
              <th scope="col" className="px-4 py-3">Status</th>
              <th scope="col" className="px-4 py-3">Joined</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
            {users.map((u) => {
              const isSelf = u.id === currentUserId;
              const rowBusy = roleMutation.isPending && roleMutation.variables?.id === u.id;
              return (
                <tr key={u.id}>
                  <td className="px-4 py-3 font-medium">
                    {u.name} {isSelf && <span className="text-xs text-slate-500 dark:text-slate-400">(you)</span>}
                  </td>
                  <td className="px-4 py-3">{u.email}</td>
                  <td className="px-4 py-3">
                    <select
                      aria-label={`Role of ${u.name}`}
                      value={u.role}
                      disabled={isSelf || rowBusy}
                      onChange={(e) => roleMutation.mutate({ id: u.id, role: e.target.value as Role })}
                      className={`${inputBase} w-auto border-slate-300 capitalize dark:border-slate-700`}
                    >
                      {ROLES.map((r) => (
                        <option key={r} value={r} className="capitalize">{r}</option>
                      ))}
                    </select>
                  </td>
                  <td className="px-4 py-3">{u.isActive ? 'Active' : 'Inactive'}</td>
                  <td className="whitespace-nowrap px-4 py-3">{formatDate(u.createdAt)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-slate-500 dark:text-slate-400">You cannot change your own role.</p>
    </div>
  );
}