import { useState } from "react";

const CharacterCounter = () => {
  const [text, setText] = useState("");

  return (
    <div>
      <h2>Character Counter</h2>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type something..."
      />
      <p>Characters: {text.length}</p>
    </div>
  );
};

export default CharacterCounter;