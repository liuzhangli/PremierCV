/* ─── PrivacyPage ──────────────────────────────────────────────────────────────
   Politique de confidentialité de premiercv.fr
   Le CV reste dans le navigateur. Vercel héberge les avis envoyés et fournit
   le service de mesure d’audience.
─────────────────────────────────────────────────────────────────────────── */
export default function PrivacyPage({ onBack }) {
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
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h1 className="text-base font-bold text-gray-900">Politique de confidentialité</h1>
          </div>
        </div>
      </header>

      {/* ── Contenu ─────────────────────────────────────────── */}
      <div className="flex-1 max-w-3xl mx-auto w-full px-4 sm:px-6 py-10 space-y-4">

        {/* Bandeau résumé */}
        <div className="bg-green-50 border border-green-200 rounded-2xl px-5 py-4 flex items-start gap-3">
          <svg className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
          <div>
            <p className="font-semibold text-green-800 text-sm">Vos données vous appartiennent</p>
            <p className="text-green-700 text-xs mt-0.5 leading-relaxed">
              Les informations saisies dans le créateur de CV restent dans votre navigateur.
              Aucun cookie de suivi. Aucune inscription requise.
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">

          <div className="px-6 py-5 border-b border-gray-100">
            <h2 className="font-bold text-gray-900 text-lg">Politique de confidentialité</h2>
            <p className="text-xs text-gray-400 mt-1">Dernière mise à jour : décembre 2026</p>
          </div>

          <div className="px-6 py-6 space-y-7 text-sm text-gray-700 leading-relaxed">

            <section>
              <h3 className="font-semibold text-gray-900 text-sm mb-2 flex items-center gap-2">
                <span className="w-5 h-5 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">1</span>
                Présentation
              </h3>
              <p>
                <strong>premiercv.fr</strong> est un outil gratuit de création de CV en ligne. Cette politique
                de confidentialité décrit précisément quelles données sont collectées, pourquoi et comment
                elles sont utilisées, sur la base d'un audit du code source du site.
              </p>
            </section>

            <section>
              <h3 className="font-semibold text-gray-900 text-sm mb-3 flex items-center gap-2">
                <span className="w-5 h-5 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">2</span>
                Données saisies dans le créateur de CV
              </h3>
              <div className="p-4 bg-blue-50 rounded-xl border border-blue-100 space-y-2">
                <p className="font-medium text-blue-900 text-sm">Stockage uniquement local — aucune transmission</p>
                <p className="text-blue-800 text-xs leading-relaxed">
                  Les informations saisies pour créer votre CV (nom, adresse, e-mail, expériences professionnelles,
                  formations, compétences, etc.) sont traitées <strong>exclusivement dans la mémoire vive (RAM)
                  de votre navigateur</strong>.
                </p>
              </div>
              <ul className="mt-3 space-y-1.5 text-sm">
                <li className="flex items-start gap-2">
                  <svg className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  Aucune donnée n'est envoyée à un serveur.
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  Aucune donnée n'est enregistrée dans le stockage local du navigateur (localStorage ou sessionStorage).
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  Aucune donnée n'est partagée avec un tiers.
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-4 h-4 text-orange-400 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Les données sont <strong>définitivement perdues</strong> à la fermeture de l'onglet ou au rechargement de la page.
                </li>
              </ul>
            </section>

            <section>
              <h3 className="font-semibold text-gray-900 text-sm mb-2 flex items-center gap-2">
                <span className="w-5 h-5 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">3</span>
                Analytique — Vercel Analytics
              </h3>
              <p>
                Ce site utilise <strong>Vercel Analytics</strong>, un service d'analyse d'audience fourni par
                Vercel Inc. (hébergeur du site). Cet outil a été choisi pour son approche respectueuse
                de la vie privée.
              </p>
              <div className="mt-3 p-4 bg-gray-50 rounded-xl space-y-1.5 text-sm">
                <p className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-green-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <strong>Aucun cookie</strong> n'est déposé sur votre appareil.
                </p>
                <p className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-green-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <strong>Aucune donnée personnelle identifiable</strong> n'est collectée.
                </p>
                <p className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-green-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <strong>Les adresses IP ne sont pas stockées.</strong>
                </p>
                <p className="flex items-start gap-2">
                  <svg className="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Seules des <strong>données agrégées et anonymes</strong> sont enregistrées : nombre de visites,
                  pays d'origine estimé, type d'appareil (mobile/ordinateur).
                </p>
              </div>
              <p className="mt-3 text-xs text-gray-500">
                Politique de confidentialité de Vercel :{' '}
                <a
                  href="https://vercel.com/legal/privacy-policy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline"
                >
                  vercel.com/legal/privacy-policy
                </a>
              </p>
            </section>

            <section>
              <h3 className="font-semibold text-gray-900 text-sm mb-2 flex items-center gap-2">
                <span className="w-5 h-5 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">4</span>
                Cookies
              </h3>
              <p>
                Ce site n'utilise <strong>aucun cookie</strong> de suivi, publicitaire ou analytique.
                Aucun bandeau de consentement aux cookies n'est affiché car aucun cookie n'est déposé.
              </p>
            </section>

            <section>
              <h3 className="font-semibold text-gray-900 text-sm mb-2 flex items-center gap-2">
                <span className="w-5 h-5 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">5</span>
                Génération du PDF
              </h3>
              <p>
                Le PDF est généré directement dans votre navigateur grâce à la bibliothèque open-source
                <strong> html2pdf.js</strong>. Ce processus est entièrement local : aucune donnée n'est
                envoyée à un service externe pour la création du fichier.
              </p>
            </section>

            <section>
              <h3 className="font-semibold text-gray-900 text-sm mb-2 flex items-center gap-2">
                <span className="w-5 h-5 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">6</span>
                Avis sur le site
              </h3>
              <p>
                Après le téléchargement du PDF, vous pouvez envoyer un avis pour aider à améliorer le site.
                PremierCV enregistre la date d’envoi et les réponses que vous choisissez de donner dans
                un espace privé chez Vercel. Les réponses peuvent contenir une note, les fonctionnalités
                utilisées, une catégorie de profil et une suggestion.
              </p>
              <p className="mt-2">
                Le formulaire d’avis ne joint pas votre CV et ne demande pas vos coordonnées. Évitez d’indiquer
                des informations personnelles dans le champ de suggestion.
              </p>
            </section>

            <section>
              <h3 className="font-semibold text-gray-900 text-sm mb-2 flex items-center gap-2">
                <span className="w-5 h-5 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">7</span>
                Vos droits (RGPD)
              </h3>
              <p>
                Dans le cadre du Règlement Général sur la Protection des Données (RGPD — UE 2016/679),
                vous disposez de droits sur vos données personnelles : accès, rectification, effacement,
                portabilité et opposition.
              </p>
            </section>

            <section>
              <h3 className="font-semibold text-gray-900 text-sm mb-2 flex items-center gap-2">
                <span className="w-5 h-5 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">8</span>
                Modifications
              </h3>
              <p>
                Cette politique peut être mise à jour à tout moment pour refléter les évolutions du site.
                La date de dernière mise à jour est indiquée en haut de cette page.
              </p>
            </section>

          </div>
        </div>
      </div>
    </div>
  )
}
