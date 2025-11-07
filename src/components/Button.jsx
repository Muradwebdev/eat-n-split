const Button = ({ children, setIsOpen, handlerSelect, id }) => {
  return (
    <button
      className="button"
      onClick={() => {
        if (setIsOpen) setIsOpen((prew) => !prew);
        if (handlerSelect) handlerSelect(id);
      }}
    >
      {children}
    </button>
  );
};

export default Button;
