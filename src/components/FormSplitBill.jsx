import Button from "./Button";

const FormSplitBill = () => {
  return (
    <form className="form-split-bill">
      <h2>Split a bill with name</h2>

      <label>💰 Bill value</label>
      <input type="text" value="" />

      <label>🧍‍♀️ Your expense</label>
      <input type="text" value="" />

      <label>👫 name's expense</label>
      <input type="text" disabled value="" />

      <label>🤑 Who is paying the bill</label>
      <select value="">
        <option value="user">You</option>
        <option value="friend">name</option>
      </select>

      <Button>Split bill</Button>
    </form>
  );
};

export default FormSplitBill;
