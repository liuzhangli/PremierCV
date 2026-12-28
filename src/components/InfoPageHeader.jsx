export default function InfoPageHeader({ onBack }) {
  return (
    <header className="site-header sticky top-0 z-50">
      <div className="mx-auto flex max-w-3xl items-center gap-4 px-4 py-3 sm:px-6">
        <button type="button" onClick={onBack} className="btn-secondary">
          <svg aria-hidden="true" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Retour
        </button>
        <div className="site-wordmark">Premier<span>CV</span></div>
      </div>
    </header>
  )
}
