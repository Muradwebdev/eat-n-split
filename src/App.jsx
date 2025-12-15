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

  const [selectedFriendId, setSelectedFriendId] = useState(null);
  const [selectItem, setSelectItem] = useState(null);

  const friendAdd = (newItem) => {
    setFriends((friends) => [newItem, ...friends]);
  };

  const handlerSelect = (id) => {
    setSelectedFriendId((prevId) => (prevId === id ? null : id));

    setSelectItem((prevItem) =>
      prevItem?.id === id ? null : friends.find((item) => item.id === id)
    );
  };
  function handleSplitBill(value) {
    setFriends((friends) =>
      friends.map((friend) =>
        friend.id === selectedFriendId
          ? { ...friend, balance: friend.balance + value }
          : friend
      )
    );
  }

  return (
    <div className="app">
      <div className="sidebar">
        <FriendList
          friends={friends}
          handlerSelect={handlerSelect}
          selectedFriendId={selectedFriendId}
        />
        <FormAddFriend isOpen={isOpen} friendAdd={friendAdd} />
        <Button isOpen={isOpen} setIsOpen={setIsOpen}>
          {isOpen ? "Close" : "Add friend"}
        </Button>
      </div>
      <FormSplitBill
        selectItem={selectItem}
        handleSplitBill={handleSplitBill}
      />
    </div>
  );
};

export default App;
