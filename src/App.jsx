import { useState } from "react";
import "./App.css";

function App() {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [filter, setFilter] = useState("All");
  const [expenses, setExpenses] = useState([]);

  const addExpense = () => {
    if (title === "" || amount === "") return;

    setExpenses([
      ...expenses,
      { id: Date.now(), title, amount: Number(amount), category }
    ]);

    setTitle("");
    setAmount("");
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter(exp => exp.id !== id));
  };

  const shownExpenses =
    filter === "All"
      ? expenses
      : expenses.filter(exp => exp.category === filter);

  const total = shownExpenses.reduce((sum, exp) => sum + exp.amount, 0);

  return (
    <>
      <h1>Expense Tracker</h1>

      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <select onChange={(e) => setCategory(e.target.value)}>
        <option>Food</option>
        <option>Travel</option>
        <option>Shopping</option>
      </select>

      <button onClick={addExpense}>Add</button>

      <hr />

      <select onChange={(e) => setFilter(e.target.value)}>
        <option>All</option>
        <option>Food</option>
        <option>Travel</option>
        <option>Shopping</option>
      </select>

      <ul>
        {shownExpenses.map((exp) => (
          <li key={exp.id}>
            {exp.title} - ₹{exp.amount} ({exp.category})
            <button onClick={() => deleteExpense(exp.id)}>X</button>
          </li>
        ))}
      </ul>

      <h2>Total: ₹ {total}</h2>
    </>
  );
}

export default App;
