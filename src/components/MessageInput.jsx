import { useState } from "react";


function MessageInput({ onSendMessage }) {
  const [message, setMessage] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    const text = message.trim();

    if (!text) return;

    onSendMessage(text);

    setMessage("");
  }

  return (
    <form className="input-window" onSubmit={handleSubmit}>
      <input
        className="input"
        type="text"
        placeholder="Digite uma mensagem..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <button className='submit' type="submit">
<svg fill="#ffffff" width="25px" height="25px" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
  
  <g id="Paper_Plane" data-name="Paper Plane">
    <path  d="M21.061,11.077,3.741,4.157a.994.994,0,0,0-1.17.32,1,1,0,0,0-.01,1.22l4.49,6a.525.525,0,0,1-.01.62L2.511,18.3a1.02,1.02,0,0,0,0,1.22,1,1,0,0,0,.8.4,1.021,1.021,0,0,0,.38-.07l17.36-6.9a1.006,1.006,0,0,0,.01-1.87ZM3.371,5.087l16.06,6.42H8.061a1.329,1.329,0,0,0-.21-.41Zm-.06,13.82,4.53-5.98a1.212,1.212,0,0,0,.22-.42h11.38Z"/>
  </g>
</svg>
      </button>
    </form>
  );
}

export default MessageInput;