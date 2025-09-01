"use client"

import { useRef, useState } from "react"
import styles from "./chat-ui.module.css"

import GraphMFERemote from './GraphMFERemote';

export function ChatUI({ messages, loading, onSend, showGraph, showAssayRegistration, AssayRegistrationProvider }) {
  const [input, setInput] = useState("");
  const listRef = useRef(null);

  const handleSend = (e) => {
    e.preventDefault();
    if (input.trim()) {
      onSend(input);
      setInput('');
    }
  };
  // Add this to your ChatBot.jsx for intelligent form population via chat
const parseAssayDataFromMessage = (message) => {
  const data = {};
  
  // Extract assay name
  const nameMatch = message.match(/name(?:\s+is)?\s*[:\-]?\s*([^,.\n]+)/i);
  if (nameMatch) data.name = nameMatch[1].trim();
  
  // Extract target
  const targetMatch = message.match(/target(?:\s+is)?\s*[:\-]?\s*([^,.\n]+)/i);
  if (targetMatch) data.target = targetMatch[1].trim();
  
  // Extract description
  const descMatch = message.match(/description(?:\s+is)?\s*[:\-]?\s*([^.\n]+)/i);
  if (descMatch) data.description = descMatch[1].trim();
  
  // Extract detection technique
  const techniques = ['fluorescence', 'absorbance', 'luminescence', 'electrochemical', 'colorimetric'];
  const foundTechnique = techniques.find(tech => 
    new RegExp(tech, 'i').test(message)
  );
  if (foundTechnique) data.detectionTechnique = foundTechnique;
  
  return data;
};

// Use this in your sendMessage function to pre-populate form data
const prePopulateFormData = (message) => {
  const formData = parseAssayDataFromMessage(message);
  // Set the form data in your state or context
};

  return (
    <section className={styles.wrapper} aria-label="Chat container">
      <header className={styles.header}>
        <h1>🔬 Assay Management Assistant</h1>
        <p style={{ 
          margin: '8px 0 0 0', 
          fontSize: '14px', 
          color: '#6b7280', 
          textAlign: 'center',
          fontWeight: '400'
        }}>
          Ask me anything about assays or type "assay registration" to get started
        </p>
      </header>

      <div className={styles.messages} role="log" aria-live="polite" ref={listRef}>
        {showGraph ? (
          <GraphMFERemote />
        ) : showAssayRegistration && AssayRegistrationProvider ? (
          <div style={{ 
            height: '100%', 
            overflow: 'auto',
            background: 'white',
            borderRadius: '16px',
            boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
            animation: 'slideIn 0.3s ease-out'
          }}>
            <AssayRegistrationProvider />
          </div>
        ) : (
          <>
            {messages.length === 0 && (
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                height: '100%',
                textAlign: 'center',
                padding: '40px'
              }}>
                <div style={{
                  fontSize: '4rem',
                  marginBottom: '24px',
                  background: 'linear-gradient(135deg, #6366f1 0%, #10b981 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}>
                  💬
                </div>
                <h2 style={{
                  fontSize: '1.5rem',
                  fontWeight: '600',
                  color: '#1f2937',
                  marginBottom: '12px'
                }}>
                  Welcome! How can I help you today?
                </h2>
                <p style={{
                  fontSize: '1rem',
                  color: '#6b7280',
                  maxWidth: '500px',
                  lineHeight: '1.6'
                }}>
                  I'm your AI assistant for assay management. You can ask me questions, 
                  request graphs, or type "assay registration" to access the registration form.
                </p>
                <div style={{
                  display: 'flex',
                  gap: '12px',
                  marginTop: '24px',
                  flexWrap: 'wrap',
                  justifyContent: 'center'
                }}>
                  {[
                    '📊 Show me a graph',
                    '🧪 Assay registration',
                    '❓ Help with assays'
                  ].map((suggestion, idx) => (
                    <button
                      key={idx}
                      onClick={() => onSend(suggestion.split(' ').slice(1).join(' '))}
                      style={{
                        padding: '8px 16px',
                        borderRadius: '20px',
                        border: '2px solid #e5e7eb',
                        background: 'white',
                        color: '#6b7280',
                        cursor: 'pointer',
                        fontSize: '14px',
                        transition: 'all 0.2s ease'
                      }}
                      onMouseOver={(e) => {
                        e.target.style.borderColor = '#6366f1';
                        e.target.style.color = '#6366f1';
                        e.target.style.transform = 'translateY(-1px)';
                      }}
                      onMouseOut={(e) => {
                        e.target.style.borderColor = '#e5e7eb';
                        e.target.style.color = '#6b7280';
                        e.target.style.transform = 'translateY(0)';
                      }}
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            )}
            {messages.map((m, idx) => {
              const isUser = m.sender === "user" || m.role === "user";
              const text = m.text || m.content;
              return (
                <div key={m.id || idx} className={`${styles.line} ${isUser ? styles.lineUser : styles.lineAssistant}`}>
                  <div className={`${styles.bubble} ${isUser ? styles.bubbleUser : styles.bubbleAssistant}`}>
                    <span className={styles.preWrap}>{text}</span>
                  </div>
                </div>
              )
            })}
            {loading && (
              <div className={`${styles.line} ${styles.lineAssistant}`}>
                <div className={`${styles.bubble} ${styles.bubbleAssistant}`}>
                  <span className={styles.preWrap}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ 
                        width: '8px', 
                        height: '8px', 
                        background: '#6366f1', 
                        borderRadius: '50%',
                        animation: 'pulse 1.5s ease-in-out infinite'
                      }}></span>
                      Bot is typing...
                    </span>
                  </span>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      <div className={styles.inputBar}>
        <form className={styles.composer} onSubmit={handleSend}>
          <input
            className={styles.input}
            placeholder="Type your message here..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSend(e);
              }
            }}
            aria-label="Message"
            disabled={loading}
          />
          <button type="submit" disabled={loading || !input.trim()} className={styles.sendBtn}>
            {loading ? '⏳' : '🚀'} Send
          </button>
        </form>
      </div>
    </section>
  );
}
