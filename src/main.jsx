import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Theme } from '@astryxdesign/core/theme'
import '@fontsource-variable/atkinson-hyperlegible-next/wght.css'
import '@fontsource-variable/stix-two-text/wght.css'
import '@astryxdesign/core/reset.css'
import '@astryxdesign/core/astryx.css'
import './index.css'
import App from './App.jsx'
import { studyflowTheme } from './theme.js'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Theme theme={studyflowTheme} mode="light">
      <App />
    </Theme>
  </StrictMode>,
)
