import { AssayRegistrationProvider } from './context/AssayRegistrationContext'
import AssayForm from './components/AssayForm/AssayForm'

function App() {
  return (
    <AssayRegistrationProvider>
      <div style={{ padding: '20px' }}>
        <h1>Shared Components Demo</h1>
        <AssayForm />
      </div>
    </AssayRegistrationProvider>
  )
}

export default App
