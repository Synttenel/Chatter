
import React from "react";
import { useState } from "react";

function Message({ message, currentUser }) {
  const isCurrentUser = message.uid === currentUser.uid;

  return (
    <div
      className={`message-card ${
        isCurrentUser ? "message-right" : "message-left"
      }`}
    >
      {!isCurrentUser && (
        <img
          className="message-image"
          src={message.photo}
          alt={message.name}
        />
      )}

      <div
        className={`message-text-container ${
          isCurrentUser ? "message-own" : "message-other"
        }`}
      >
        {!isCurrentUser && (
          <span className="message-name">{message.name}</span>
        )}

        <p className="message-text">{message.text}</p>
      </div>

      {isCurrentUser && (
        <img
          className="message-image"
          src={message.photo}
          alt={message.name}
        />
      )}
    </div>
  );
}

export default Message;