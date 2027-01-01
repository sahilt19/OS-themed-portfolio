import posthog from 'posthog-js'

const config = {
  VITE_POSTHOG_PROJECT_TOKEN: import.meta.env.VITE_POSTHOG_PROJECT_TOKEN,
  VITE_POSTHOG_HOST: import.meta.env.VITE_POSTHOG_HOST,
}
const missing = Object.keys(config).filter((name) => !config[name])
const enabled = missing.length === 0

// Pageviews (including /blog/<slug> navigation), page leaves and link clicks are captured automatically.
if (enabled) {
  posthog.init(config.VITE_POSTHOG_PROJECT_TOKEN, {
    api_host: config.VITE_POSTHOG_HOST,
    defaults: '2026-08-30',
  })
} else if (import.meta.env.DEV) {
  for (const name of missing) {
    console.error(`${name} variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once ${name} is configured`)
  }
}

export function track(event, properties) {
  if (enabled) posthog.capture(event, properties)
}
