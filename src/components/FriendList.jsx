import Friend from "./Friend";

const FriendList = ({ friends }) => {
  return (
    <div> 
      <ul>
        {friends &&
          friends.map((friend) => <Friend friend={friend} key={friend.id} />)}
      </ul>
    </div>
  );
};

export default FriendList;
