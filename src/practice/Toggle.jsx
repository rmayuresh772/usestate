import { useState } from "react";

const Toggle = () => {
  const [isVisible, setIsVisible] = useState(true);

  return (
    <div>
      <h2>Toggle</h2>
      <button onClick={() => setIsVisible(!isVisible)}>
        {isVisible ? "Hide" : "Show"}
      </button>

      {isVisible && <p>This text can be toggled 👀</p>}
    </div>
  );
};

export default Toggle;