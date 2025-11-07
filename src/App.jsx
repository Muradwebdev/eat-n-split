import { useState } from "react";
import "./App.css";
import Button from "./components/Button";
import FormAddFriend from "./components/FormAddFriend";
import FormSplitBill from "./components/FormSplitBill";
import FriendList from "./components/FriendList";
const initialFriends = [
  {
    id: 118836,
    name: "Clark",
    image: "https://i.pravatar.cc/48?u=118836",
    balance: -7,
  },
  {
    id: 933372,
    name: "Sarah",
    image: "https://i.pravatar.cc/48?u=933372",
    balance: 20,
  },
  {
    id: 499476,
    name: "Anthony",
    image: "https://i.pravatar.cc/48?u=499476",
    balance: 0,
  },
];
const App = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [friends, setFriends] = useState(initialFriends);
  const [selectItem, setSelectItem] = useState("");
  const [expense, setExpense] = useState("");

  console.log(close);
  const friendAdd = (newItem) => {
    setFriends((friends) => [newItem, ...friends]);
  };

  const handlerSelect = (id) => {
    setSelectItem(friends.find((item) => item.id === id));
  };

  return (
    <div className="app">
      <div className="sidebar">
        <FriendList friends={friends} handlerSelect={handlerSelect} />
        <FormAddFriend isOpen={isOpen} friendAdd={friendAdd} />
        <Button isOpen={isOpen} setIsOpen={setIsOpen}>
          {isOpen ? "Close" : "Add friend"}
        </Button>
      </div>
      <FormSplitBill
        selectItem={selectItem}
        expense={expense}
        setExpense={setExpense}
      />
    </div>
  );
};

export default App;
