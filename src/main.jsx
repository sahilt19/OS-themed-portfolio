import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import posthog from 'posthog-js'
import './index.css'
import App from './App.jsx'

const posthogToken = import.meta.env.VITE_POSTHOG_PROJECT_TOKEN
const posthogHost = import.meta.env.VITE_POSTHOG_HOST

if (posthogToken && posthogHost) {
  posthog.init(posthogToken, {
    api_host: posthogHost,
    defaults: '2026-08-30',
    // Sends uncaught errors and unhandled rejections to Error Tracking. React 19
    // reports uncaught render errors to window.onerror, so those are included.
    capture_exceptions: true,
    // Labels the records sent with posthog.logger in PostHog Logs.
    logs: {
      serviceName: 'os-personal-site',
      environment: import.meta.env.MODE,
    },
  })
} else if (import.meta.env.DEV) {
  const missing = posthogToken ? 'VITE_POSTHOG_HOST' : 'VITE_POSTHOG_PROJECT_TOKEN'
  // Thrown from a microtask so the error is reported without stopping the render.
  queueMicrotask(() => {
    throw new Error(
      `${missing} variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once ${missing} is configured`,
    )
  })
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
