export default function TransactionsTable({ rows = [] }) {
  if (!rows.length) return <div>No transactions yet</div>;

  return (
    <table>
      <thead>
        <tr>
          <th>custom_order_id</th><th>collect_id</th><th>order_amount</th><th>transaction_amount</th><th>status</th><th>payment_time</th>
        </tr>
      </thead>
      <tbody>
        {rows.map(r => (
          <tr key={r.collect_id || Math.random()}>
            <td>{r.custom_order_id || '-'}</td>
            <td>{r.collect_id}</td>
            <td>{r.order_amount}</td>
            <td>{r.transaction_amount}</td>
            <td>{r.status}</td>
            <td>{r.payment_time ? new Date(r.payment_time).toLocaleString() : '-'}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
