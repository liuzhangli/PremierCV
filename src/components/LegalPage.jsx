/* ─── LegalPage ────────────────────────────────────────────────────────────────
   Mentions légales de premiercv.fr
   Conforme à la loi LCEN du 21 juin 2004.
   Aucune information personnelle de l'éditeur n'est mentionnée (particulier).
─────────────────────────────────────────────────────────────────────────── */
export default function LegalPage({ onBack }) {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">

      {/* ── Header ──────────────────────────────────────────── */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-3 flex items-center gap-4">
          <button
            onClick={onBack}
            className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-xl transition-all duration-200"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Retour
          </button>
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-blue-800 rounded-xl flex items-center justify-center flex-shrink-0">
              <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
              </svg>
            </div>
            <h1 className="text-base font-bold text-gray-900">Mentions légales</h1>
          </div>
        </div>
      </header>

      {/* ── Contenu ─────────────────────────────────────────── */}
      <div className="flex-1 max-w-3xl mx-auto w-full px-4 sm:px-6 py-10">
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">

          <div className="px-6 py-5 border-b border-gray-100">
            <h2 className="font-bold text-gray-900 text-lg">Mentions légales</h2>
            <p className="text-xs text-gray-400 mt-1">
              Conformément à la loi n°2004-575 du 21 juin 2004 pour la Confiance dans l'Économie Numérique (LCEN)
            </p>
          </div>

          <div className="px-6 py-6 space-y-7 text-sm text-gray-700 leading-relaxed">

            <section>
              <h3 className="font-semibold text-gray-900 text-sm mb-2 flex items-center gap-2">
                <span className="w-5 h-5 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">1</span>
                Éditeur du site
              </h3>
              <p>
                Le site <strong>premiercv.fr</strong> est édité par un particulier à titre personnel et non commercial.
              </p>
              <p className="mt-2 text-gray-500 text-xs">
                Conformément à l'article 6-III-2 de la LCEN, les coordonnées de l'éditeur sont
                communiquées sur demande auprès de l'hébergeur ci-dessous.
              </p>
            </section>

            <section>
              <h3 className="font-semibold text-gray-900 text-sm mb-2 flex items-center gap-2">
                <span className="w-5 h-5 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">2</span>
                Hébergement
              </h3>
              <p>Ce site est hébergé par :</p>
              <div className="mt-3 p-4 bg-gray-50 rounded-xl text-sm space-y-1">
                <p className="font-semibold text-gray-900">Vercel Inc.</p>
                <p className="text-gray-600">440 N Barranca Ave #4133, Covina, CA 91723 — États-Unis</p>
                <a
                  href="https://vercel.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline text-xs"
                >
                  https://vercel.com
                </a>
              </div>
            </section>

            <section>
              <h3 className="font-semibold text-gray-900 text-sm mb-2 flex items-center gap-2">
                <span className="w-5 h-5 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">3</span>
                Objet du site
              </h3>
              <p>
                premiercv.fr est un outil gratuit de création de CV en ligne. Il permet aux utilisateurs
                de composer un CV personnalisé, de le prévisualiser en temps réel et de le télécharger au
                format PDF, sans inscription ni création de compte.
              </p>
            </section>

            <section>
              <h3 className="font-semibold text-gray-900 text-sm mb-2 flex items-center gap-2">
                <span className="w-5 h-5 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">4</span>
                Propriété intellectuelle
              </h3>
              <p>
                L'ensemble du contenu de ce site (code source, modèles de CV, design graphique, textes)
                est la propriété exclusive de l'éditeur. Toute reproduction, distribution ou utilisation
                sans autorisation préalable est interdite.
              </p>
            </section>

            <section>
              <h3 className="font-semibold text-gray-900 text-sm mb-2 flex items-center gap-2">
                <span className="w-5 h-5 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">5</span>
                Responsabilité
              </h3>
              <p>
                Les données saisies dans le créateur de CV (informations personnelles, expériences, compétences…)
                ne sont jamais transmises à un serveur et restent sous la seule responsabilité de l'utilisateur.
                Elles sont stockées uniquement dans la mémoire temporaire du navigateur et perdues à la
                fermeture de l'onglet.
              </p>
              <p className="mt-2">
                L'éditeur ne peut être tenu responsable d'un usage inapproprié du site ou des documents
                générés.
              </p>
            </section>

            <section>
              <h3 className="font-semibold text-gray-900 text-sm mb-2 flex items-center gap-2">
                <span className="w-5 h-5 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">6</span>
                Droit applicable
              </h3>
              <p>
                Ce site est soumis au droit français. Tout litige relatif à son utilisation sera de la
                compétence exclusive des tribunaux français.
              </p>
            </section>

          </div>

          <div className="px-6 py-4 bg-gray-50 border-t border-gray-100">
            <p className="text-xs text-gray-400">
              Dernière mise à jour : juin 2026
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
