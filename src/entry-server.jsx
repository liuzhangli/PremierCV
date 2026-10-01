/* ─── Point d'entrée serveur (prérendu) ───────────────────────────────────────
   Utilisé uniquement au build par scripts/prerender.mjs. Le navigateur, lui,
   continue d'entrer par src/main.jsx.

   StaticRouter vient de « react-router » : en v7, le sous-chemin
   « react-router-dom/server » n'est plus exporté.
─────────────────────────────────────────────────────────────────────────── */
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import App from './App.jsx'

export function render(path) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={path}>
        <App />
      </StaticRouter>
    </StrictMode>
  )
}

export { ROUTE_META, SITE_URL } from './data/routeMeta'
