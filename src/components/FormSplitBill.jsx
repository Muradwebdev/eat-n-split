import { useState } from "react";
import Button from "./Button";

const FormSplitBill = ({ selectItem, handleSplitBill }) => {
  const [bill, setBill] = useState("");
  const [paidByUser, setPaidByUser] = useState("");
  const paidByFriend = bill ? bill - paidByUser : "";
  const [whoIsPaying, setWhoIsPaying] = useState("user");

 function handleSubmit(e) {
  e.preventDefault();
  if (!bill || !paidByUser) return;

  const value =
    whoIsPaying === "user" ? paidByFriend : -paidByUser;

  handleSplitBill(value);

  setBill("");
  setPaidByUser("");
}


  if (!selectItem) return;

  return (
    <form className="form-split-bill" onSubmit={handleSubmit}>
      <h2>
        Split a bill with <em></em> {selectItem.name}
      </h2>

      <label>💰 Bill value</label>
      <input
        type="text"
        value={bill}
        onChange={(e) => setBill(Number(e.target.value))}
      />

      <label>🧍‍♀️ Your expense</label>
      <input
        type="text"
        value={paidByUser}
        onChange={(e) =>
          setPaidByUser(
            Number(e.target.value) > bill ? paidByUser : Number(e.target.value)
          )
        }
      />

      <label>👫 {selectItem.name}'s expense</label>
      <input type="text" disabled value={paidByFriend} />

      <label>🤑 Who is paying the bill</label>
      <select
        value={whoIsPaying}
        onChange={(e) => setWhoIsPaying(e.target.value)}
      >
        <option value="user">You</option>
        <option value={selectItem.name}>{selectItem.name}</option>
      </select>

      <Button>Split bill</Button>
    </form>
  );
};

export default FormSplitBill;
