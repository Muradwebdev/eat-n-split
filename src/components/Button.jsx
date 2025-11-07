const Button = ({ children, setIsOpen }) => {
  return (
    <button
      className="button"
      onClick={() => {
        if (setIsOpen) setIsOpen((prew) => !prew);
      }}
    >
      {children}
    </button>
  );
};

export default Button;
