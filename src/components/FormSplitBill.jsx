import { useState } from "react";
import Button from "./Button";

const FormSplitBill = ({ selectItem, expense }) => {
  const [bill, setBill] = useState("");
  const [yourExpense, setYourExpense] = useState("");
  const [payyingName, setPayyingName] = useState("");
  if (!selectItem) return;
  return (
    <form className="form-split-bill">
      <h2>
        Split a bill with <em></em> {selectItem.name}
      </h2>

      <label>💰 Bill value</label>
      <input
        type="text"
        value={bill}
        onChange={(e) => setBill(e.target.value)}
      />

      <label>🧍‍♀️ Your expense</label>
      <input
        type="text"
        value={yourExpense}
        onChange={(e) => setYourExpense(e.target.value)}
      />

      <label>👫 {selectItem.name}'s expense</label>
      <input type="text" disabled value={expense} />

      <label>🤑 Who is paying the bill</label>
      <select
        value={payyingName}
        onChange={(e) => setPayyingName(e.target.value)}
      >
        <option value="user">You</option>
        <option value={selectItem.name}>{selectItem.name}</option>
      </select>

      <Button>Split bill</Button>
    </form>
  );
};

export default FormSplitBill;
