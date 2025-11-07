import { useState } from "react";
import Button from "./Button";

const FormAddFriend = ({ isOpen, friendAdd }) => {
  const [name, setName] = useState("");
  const [image, setImage] = useState("https://i.pravatar.cc/48");

  const handlerAddFriend = (e) => {
    e.preventDefault();
    if (!name.trim()) return alert("Name daxil edin !!!");
    if (!isNaN(name.trim())) return alert("Eded daxil edile bilmez !!!");
    const id = crypto.randomUUID();
    const newFriend = {
      id,
      name,
      image: `${image}?=${id}`,
      balance: 0,
    };
    friendAdd(newFriend);
    setName("");
    setImage("https://i.pravatar.cc/48");
  };
  if (!isOpen) return null;

  return (
    <form className="form-add-friend" onSubmit={handlerAddFriend}>
      <label>🫂Friend name</label>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <label>🖼️Image Url</label>
      <input
        type="text"
        value={image}
        onChange={(e) => setImage(e.target.value)}
      />
      <Button>Add</Button>
    </form>
  );
};

export default FormAddFriend;
