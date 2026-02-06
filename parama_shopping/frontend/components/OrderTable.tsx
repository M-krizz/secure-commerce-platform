"use client";

type OrderItem = {
  product_id?: number;
  name?: string;
  price?: number;
  quantity?: number;
};

export type OrderRow = {
  order_id: number;
  transaction_id?: string | null;
  status?: string;
  created_at: string;
  items?: OrderItem[];
  total?: number;
  delivery?: {
    name?: string;
    phone?: string;
    address_line1?: string;
    address_line2?: string;
    city?: string;
    state?: string;
    postal_code?: string;
    country?: string;
  };
};

type OrderTableProps = {
  orders: OrderRow[];
};

function formatDate(dateStr: string): string {
  try {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return dateStr;
  }
}

const statusStyles: Record<string, string> = {
  PENDING: "badge-warning",
  PROCESSING: "badge-primary",
  SHIPPED: "badge-accent",
  DELIVERED: "badge-success",
  COMPLETED: "badge-success",
  CANCELLED: "badge-danger",
};

export default function OrderTable({ orders }: OrderTableProps) {
  if (orders.length === 0) {
    return null;
  }

  return (
    <div className="overflow-x-auto">
      <table className="table-modern">
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Transaction ID</th>
            <th>Items</th>
            <th>Status</th>
            <th>Total</th>
            <th>Delivery</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o.order_id}>
              <td>
                <span className="font-mono text-sm font-semibold text-surface-900 dark:text-surface-100">
                  #{o.order_id}
                </span>
              </td>
              <td>
                {o.transaction_id ? (
                  <span className="font-mono text-xs bg-surface-100 dark:bg-surface-700 px-2 py-1 rounded-lg">
                    {o.transaction_id.slice(0, 12)}...
                  </span>
                ) : (
                  <span className="text-surface-400">-</span>
                )}
              </td>
              <td>
                <span className="badge badge-primary">
                  {o.items?.length ?? 0} item{(o.items?.length ?? 0) !== 1 ? 's' : ''}
                </span>
              </td>
              <td>
                <span className={`badge ${statusStyles[o.status || ''] || 'badge-primary'}`}>
                  {o.status || 'PENDING'}
                </span>
              </td>
              <td>
                <span className="font-semibold gradient-text">₹{(o.total ?? 0).toLocaleString()}</span>
              </td>
              <td>
                {o.delivery?.name ? (
                  <div>
                    <p className="font-medium text-surface-900 dark:text-surface-100">{o.delivery.name}</p>
                    <p className="text-xs text-surface-500 dark:text-surface-400">
                      {[o.delivery.city, o.delivery.state].filter(Boolean).join(", ") || "-"}
                    </p>
                  </div>
                ) : (
                  <span className="text-surface-400">-</span>
                )}
              </td>
              <td>
                <span className="text-surface-600 dark:text-surface-400">{formatDate(o.created_at)}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
