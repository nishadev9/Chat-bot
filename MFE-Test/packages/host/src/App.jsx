import ChatBot from './components/ChatBot';
import './App.css';
import { AssayRegistrationProvider } from 'sharedComponents/AssayRegistrationProvider';

function App() {
  return (
    <AssayRegistrationProvider>
      <div style={{ height: '100vh', width: '100%', display: 'flex', flexDirection: 'column' }}>
        <ChatBot />
      </div>
    </AssayRegistrationProvider>
  );
}

export default App;