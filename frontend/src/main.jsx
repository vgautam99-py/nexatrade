import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { ContactProvider } from './config/ContactContext'
import { ToastProvider } from './components/Toast'
import './styles/nexatrade.css'
import './styles/app.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <ContactProvider>
        <ToastProvider>
          <App />
        </ToastProvider>
      </ContactProvider>
    </BrowserRouter>
  </React.StrictMode>,
)
