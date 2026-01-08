import "./App.css";
import { useState } from "react";

function App() {
  const [text, setText] = useState("Greeting Message");
  const [inputText, setInputText] = useState("");
  const getInput = (event) => {
    setInputText(event.target.value);
  };
  const updateText = () => {
    if (inputText.trim() === "") {
      setText("Greeting Message");
    } else {
      setText(inputText);
    }
  };
  return (
    <div className="App">
      <div className="greeting-container">{text}</div>
      <div className="input-container">
        <label htmlFor="greeting-message">New Greeting Message</label>
        <input id="greeting-message" type="text" onChange={getInput} />
      </div>

      <div className="buttons">
        <button onClick={updateText}>Update text</button>
      </div>
    </div>
  );
}

export default App;
