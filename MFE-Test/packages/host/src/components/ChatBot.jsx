import React, { useState } from 'react';
import { ChatUI } from './Chat';
import GraphMFERemote from './GraphMFERemote';
import AssayForm from 'sharedComponents/AssayForm';
import './ChatBot.css';

function ChatBot() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showGraph, setShowGraph] = useState(false);
  const [showAssayRegistration, setShowAssayRegistration] = useState(false);

  const sendMessage = async (userMessage) => {
    setMessages((msgs) => [...msgs, { sender: 'user', text: userMessage }]);
    
    if (/graph/i.test(userMessage)) {
      setShowGraph(true);
      setShowAssayRegistration(false);
      return;
    }
    
    if (/assay registration/i.test(userMessage)) {
      setShowAssayRegistration(true);
      setShowGraph(false);
      setMessages((msgs) => [...msgs, { 
        sender: 'bot', 
        text: 'I\'ll help you with assay registration. Here\'s the registration form:' 
      }]);
      return;
    }
    
    setLoading(true);
    try {
      const res = await fetch('http://localhost:3000/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMessage }),
      });
      const data = await res.json();
      setMessages((msgs) => [...msgs, { sender: 'bot', text: data.response }]);
      
      if (/assay registration/i.test(data.response)) {
        setShowAssayRegistration(true);
        setShowGraph(false);
      }
    } catch {
      setMessages((msgs) => [...msgs, { 
        sender: 'bot', 
        text: 'Error: Could not get response.' 
      }]);
    } finally {
      setLoading(false);
    }
  };

  const handleAssaySubmit = (registeredAssay) => {
    setMessages((msgs) => [...msgs, { 
      sender: 'bot', 
      text: `Great! I've registered your assay "${registeredAssay.name}" successfully. You can continue chatting or register another assay.` 
    }]);
    setShowAssayRegistration(false);
  };

  return (
    <ChatUI 
      messages={messages} 
      loading={loading} 
      onSend={sendMessage} 
      showGraph={showGraph}
      showAssayRegistration={showAssayRegistration}
      AssayRegistrationProvider={() => (
        <AssayForm 
          onSubmit={handleAssaySubmit}
          chatMode={true}
          showTitle={false}
        />
      )}
    />
  );
}

export default ChatBot;