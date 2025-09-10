const BalanceCard = ({ transactions }) => {
  const total = transactions.reduce((acc, tx) => {
    return tx.type === "entrada" ? acc + tx.amount : acc - tx.amount;
  }, 0);

  return (
    <div className="balance">
      <h2>Saldo Atual</h2>
      <p>R$ {total.toFixed(2)}</p>
    </div>
  );
};

export default BalanceCard;
