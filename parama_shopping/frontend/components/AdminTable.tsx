"use client";

type AdminUserRow = {
  id: number;
  name: string;
  email: string;
  role: number;
  status?: string;
};

type AdminTableProps = {
  users: AdminUserRow[];
  onToggle: (id: number) => void;
};

const ROLE_LABELS: Record<number, string> = {
  1: "Customer",
  2: "Admin",
  3: "Seller",
};

const ROLE_BADGES: Record<number, string> = {
  1: "badge-primary",
  2: "badge-danger",
  3: "badge-accent",
};

export default function AdminTable({ users, onToggle }: AdminTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="table-modern">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {users.length === 0 ? (
            <tr>
              <td colSpan={6} className="px-4 py-12 text-center">
                <div className="flex flex-col items-center">
                  <svg className="w-10 h-10 text-surface-300 dark:text-surface-600 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                  <p className="text-sm text-surface-500 dark:text-surface-400">No users found</p>
                </div>
              </td>
            </tr>
          ) : (
            users.map((user) => (
              <tr key={user.id}>
                <td>
                  <span className="font-mono text-sm font-semibold text-surface-900 dark:text-surface-100">#{user.id}</span>
                </td>
                <td>
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center text-sm font-bold text-white">
                      {user.name.charAt(0).toUpperCase()}
                    </div>
                    <span className="font-medium text-surface-900 dark:text-surface-100">{user.name}</span>
                  </div>
                </td>
                <td className="text-surface-600 dark:text-surface-400">{user.email}</td>
                <td>
                  <span className={`badge ${ROLE_BADGES[user.role] || 'badge-primary'}`}>
                    {ROLE_LABELS[user.role] ?? user.role}
                  </span>
                </td>
                <td>
                  <span className={`badge ${user.status === 'ACTIVE' ? 'badge-success' : 'badge-warning'}`}>
                    {user.status ?? "ACTIVE"}
                  </span>
                </td>
                <td>
                  <button
                    type="button"
                    onClick={() => onToggle(user.id)}
                    className="btn-secondary !py-1.5 !px-3 text-xs"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                    </svg>
                    Toggle
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
