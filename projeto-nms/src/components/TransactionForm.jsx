import React, { useState } from "react";

const TransactionForm = ({ onAdd }) => {
  const [desc, setDesc] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("entrada");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!desc || !amount) return;

    const tx = {
      id: Date.now(),
      desc,
      amount: parseFloat(amount),
      type,
    };

    onAdd(tx);
    setDesc("");
    setAmount("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Descrição"
        value={desc}
        onChange={(e) => setDesc(e.target.value)}
      />
      <input
        type="number"
        placeholder="Valor"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />
      <select value={type} onChange={(e) => setType(e.target.value)}>
        <option value="entrada">Entrada</option>
        <option value="saida">Saída</option>
      </select>
      <button type="submit">Adicionar</button>
    </form>
  );
};

export default TransactionForm;
