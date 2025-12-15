import Friend from "./Friend";

const FriendList = ({ friends, handlerSelect, selectedFriendId }) => {
  return (
    <div>
      <ul>
        {friends &&
          friends.map((friend) => (
            <Friend
              friend={friend}
              key={friend.id}
              handlerSelect={handlerSelect}
              isSelected={selectedFriendId === friend.id}
            />
          ))}
      </ul>
    </div>
  );
};

export default FriendList;
