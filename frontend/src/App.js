import React, { useState } from 'react';
import ChatBox from './ChatBox';
import './styles/App.css';

function App() {
  const [messages, setMessages] = useState([]);

  const handleSendMessage = async (input) => {
    const newMessage = { type: 'user', content: input };
    setMessages([...messages, newMessage]);

    // Fetch response from the server
    try {
      const response = await fetch('http://localhost:5000/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: input }),
      });
      const data = await response.json();
      const aiMessage = { type: 'ai', content: data.message };
      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      console.error('Error communicating with backend:', error);
    }
  };

  return (
    <div className="app">
      <ChatBox messages={messages} onSendMessage={handleSendMessage} />
    </div>
  );
}

export default App;