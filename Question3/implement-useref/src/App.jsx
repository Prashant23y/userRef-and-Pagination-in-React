import React, { useRef, useState } from "react";

function FocusInput() {
  const inputRef = useRef(null);
  const [focused, setFocused] = useState(false);

  const handleClick = () => {
    inputRef.current.focus();
    setFocused(true);
  };

  return (
    <div style={{ padding: 20 }}>
      <input
        ref={inputRef}
        style={{ backgroundColor: focused ? "orange" : "white", padding: "8px", fontSize: "16px"}}
        type="text"
      />
      <button onClick={handleClick} style={{ marginLeft: 10, padding: "8px 12px" }}>
        Focus Input
      </button>
      {focused && <p style={{ marginTop: 10 }}>Focused!</p>}
    </div>
  );
}

export default FocusInput;
