function Cell({ value, onChange, fixed, hasError }) {
  return (
    <input
      className={`cell ${fixed ? "fixed" : ""} ${
        hasError ? "error" : ""
      }`}
      type="text"
      value={value}
      maxLength="1"
      disabled={fixed}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}

export default Cell;
