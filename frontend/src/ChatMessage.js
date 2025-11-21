import React from 'react';

const ChatMessage = ({ message }) => {
  const isUser = message.type === 'user';
  return (
    <div className={`message ${isUser ? 'user' : 'ai'}`}>
      <p>{message.content}</p>
    </div>
  );
};

export default ChatMessage;