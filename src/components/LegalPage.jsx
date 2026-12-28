/* ─── LegalPage ────────────────────────────────────────────────────────────────
   Mentions légales de premiercv.fr
   Conforme à la loi LCEN du 21 juin 2004.
   Aucune information personnelle de l'éditeur n'est mentionnée (particulier).
─────────────────────────────────────────────────────────────────────────── */
import InfoPageHeader from './InfoPageHeader'

export default function LegalPage({ onBack }) {
  return (
    <div className="min-h-screen bg-cream flex flex-col">

      <InfoPageHeader onBack={onBack} />

      {/* ── Contenu ─────────────────────────────────────────── */}
      <div className="flex-1 max-w-3xl mx-auto w-full px-4 sm:px-6 py-10">
        <div className="bg-parchment rounded-2xl border border-warmtan shadow-sm overflow-hidden">

          <div className="px-6 py-5 border-b border-warmtan">
            <h1 className="editorial-title text-3xl text-walnut sm:text-4xl">Mentions légales</h1>
            <p className="text-xs text-driftwood mt-1">
              Conformément à la loi n°2004-575 du 21 juin 2004 pour la Confiance dans l'Économie Numérique (LCEN)
            </p>
          </div>

          <div className="px-6 py-6 space-y-7 text-sm text-espresso leading-relaxed">

            <section>
              <h2 className="font-semibold text-walnut text-sm mb-2 flex items-center gap-2">
                <span className="w-5 h-5 bg-rust-light text-rust rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">1</span>
                Éditeur du site
              </h2>
              <p>
                Le site <strong>premiercv.fr</strong> est édité par un particulier à titre personnel et non commercial.
              </p>
              <p className="mt-2 text-driftwood text-xs">
                Conformément à l'article 6-III-2 de la LCEN, les coordonnées de l'éditeur sont
                communiquées sur demande auprès de l'hébergeur ci-dessous.
              </p>
            </section>

            <section>
              <h2 className="font-semibold text-walnut text-sm mb-2 flex items-center gap-2">
                <span className="w-5 h-5 bg-rust-light text-rust rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">2</span>
                Hébergement
              </h2>
              <p>Ce site est hébergé par :</p>
              <div className="mt-3 p-4 bg-cream rounded-xl text-sm space-y-1">
                <p className="font-semibold text-walnut">Vercel Inc.</p>
                <p className="text-espresso">440 N Barranca Ave #4133, Covina, CA 91723 — États-Unis</p>
                <a
                  href="https://vercel.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-rust hover:underline text-xs"
                >
                  https://vercel.com
                </a>
              </div>
            </section>

            <section>
              <h2 className="font-semibold text-walnut text-sm mb-2 flex items-center gap-2">
                <span className="w-5 h-5 bg-rust-light text-rust rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">3</span>
                Objet du site
              </h2>
              <p>
                premiercv.fr est un outil gratuit de création de CV en ligne. Il permet aux utilisateurs
                de composer un CV personnalisé, de le prévisualiser en temps réel et de le télécharger au
                format PDF, sans inscription ni création de compte.
              </p>
            </section>

            <section>
              <h2 className="font-semibold text-walnut text-sm mb-2 flex items-center gap-2">
                <span className="w-5 h-5 bg-rust-light text-rust rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">4</span>
                Propriété intellectuelle
              </h2>
              <p>
                L'ensemble du contenu de ce site (code source, modèles de CV, design graphique, textes)
                est la propriété exclusive de l'éditeur. Toute reproduction, distribution ou utilisation
                sans autorisation préalable est interdite.
              </p>
            </section>

            <section>
              <h2 className="font-semibold text-walnut text-sm mb-2 flex items-center gap-2">
                <span className="w-5 h-5 bg-rust-light text-rust rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">5</span>
                Responsabilité
              </h2>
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
              <h2 className="font-semibold text-walnut text-sm mb-2 flex items-center gap-2">
                <span className="w-5 h-5 bg-rust-light text-rust rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">6</span>
                Droit applicable
              </h2>
              <p>
                Ce site est soumis au droit français. Tout litige relatif à son utilisation sera de la
                compétence exclusive des tribunaux français.
              </p>
            </section>

          </div>

          <div className="px-6 py-4 bg-cream border-t border-warmtan">
            <p className="text-xs text-driftwood">
              Dernière mise à jour : juin 2026
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
