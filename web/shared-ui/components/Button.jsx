function Button({ children, onClick }) {
  return (
    <button
      onClick={onClick}
      className="bg-primary text-white px-5 py-2 rounded-lg hover:bg-blue-700"
    >
      {children}
    </button>
  );
}

export default Button;