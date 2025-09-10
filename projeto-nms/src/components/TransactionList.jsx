const TransactionList = ({ transactions }) => (
  <section>
    <h2>Transações</h2>
    <ul>
      {transactions.map((tx) => (
        <li key={tx.id}>
          {tx.desc} - R$ {tx.amount.toFixed(2)} ({tx.type})
        </li>
      ))}
    </ul>
  </section>
);

export default TransactionList;
