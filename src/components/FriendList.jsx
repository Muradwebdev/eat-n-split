import Friend from "./Friend";

const FriendList = ({
  friends,
  handlerSelect,
  close,
  setClose,
  hiddenToogle
}) => {
  return (
    <div>
      <ul>
        {friends &&
          friends.map((friend) => (
            <Friend
              friend={friend}
              key={friend.id}
              handlerSelect={handlerSelect}
              setClose={setClose}
              close={close}
              hiddenToogle={hiddenToogle}
            />
          ))}
      </ul>
    </div>
  );
};

export default FriendList;
