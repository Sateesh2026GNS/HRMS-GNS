import React from 'react'
import ReactDOM from 'react-dom/client'
import AppPreview from './AppPreview.jsx'
import ErrorBoundary from './components/ErrorBoundary.jsx'
import './index.css'

const root = document.getElementById('root')
if (!root) {
  document.body.innerHTML = '<div style="padding:2rem;color:#fff;font-family:sans-serif;">Root element not found</div>'
} else {
  ReactDOM.createRoot(root).render(
    <React.StrictMode>
      <ErrorBoundary>
        <AppPreview />
      </ErrorBoundary>
    </React.StrictMode>,
  )
}
