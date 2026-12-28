import { Link } from 'react-router-dom'

export default function GuidePageHeader() {
  return (
    <header className="site-header sticky top-0 z-50">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link to="/">
          <div className="site-wordmark">Premier<span>CV</span></div>
          <div className="site-header-muted mt-0.5 hidden text-xs font-medium sm:block">
            Ton premier CV, simple et rapide
          </div>
        </Link>
        <Link to="/creer-mon-cv" className="btn-primary text-sm">Faire mon CV</Link>
      </div>
    </header>
  )
}
