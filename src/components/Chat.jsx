
import Message from "./Message";
import React, { useEffect, useRef} from "react";
import { useState } from "react";

function Chat({ messages, currentUser }) {
  const overflow = document.getElementById("text-window");

  return (
    <div className="text-window" id="text-window">
      {messages.map((message) => (
        <Message
          key={message.id}
          message={message}
          currentUser={currentUser}
        />
      ))}
      <button className="scroll-button" id="scroll-button" onClick={() => overflow.scrollTo(0, overflow.scrollHeight)}> 
        <svg fill="white" width="20px" height="20px" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" >

        <path d="M0 0h48v48H0z" fill="none"/>
        <g id="Shopicon">
	        <g>
		        <polygon points="24,29.171 9.414,14.585 6.586,17.413 24,34.827 41.414,17.413 38.586,14.585 		"/>
	        </g>
        </g>
        </svg>
      </button>
    </div>
  );
}

export default Chat;