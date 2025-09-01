
import GraphMFERemote from './GraphMFERemote';

function ChatWindow({ messages, loading, showGraph }) {
  return (
    <div className="chat-window">
      {messages.map((msg, idx) => (
        <div key={idx} className={`chat-message ${msg.sender}`}>
          <span>{msg.text}</span>
        </div>
      ))}
      {showGraph && (
        <div className="chat-message bot graph-message">
          <GraphMFERemote />
        </div>
      )}
      {loading && <div className="chat-message bot loading">Bot is typing...</div>}
    </div>
  );
}

export default ChatWindow;
