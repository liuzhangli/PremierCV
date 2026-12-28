/* ─── FAQPage ──────────────────────────────────────────────────────────────────
   Accordion FAQ — questions fréquentes sur l'utilisation de premiercv.fr
─────────────────────────────────────────────────────────────────────────── */
import { useState } from 'react'
import InfoPageHeader from './InfoPageHeader'

const FAQ_SECTIONS = [
  {
    title: "Utilisation du site",
    items: [
      {
        q: "Comment créer mon CV avec premiercv.fr ?",
        a: "Choisissez un modèle dans le sélecteur en haut de page, puis remplissez vos informations dans le formulaire. Sur ordinateur, votre CV se met à jour en temps réel dans l'aperçu à droite. Une fois satisfait, cliquez sur « Télécharger le PDF » pour générer et enregistrer votre CV.",
      },
      {
        q: "Dois-je créer un compte pour utiliser le site ?",
        a: "Non. Aucun compte, aucune inscription et aucune adresse e-mail n'est nécessaire. Le site fonctionne entièrement sans connexion et est accessible immédiatement.",
      },
      {
        q: "Le site est-il gratuit ?",
        a: "Oui, totalement gratuit. Tous les modèles, l'aperçu en direct et le téléchargement PDF sont disponibles sans frais, sans abonnement ni publicité.",
      },
    ],
  },
  {
    title: "Modèles de CV",
    items: [
      {
        q: "Combien de modèles sont disponibles ?",
        a: "9 modèles sont proposés, adaptés à différents profils : Moderne, Minimaliste et Dynamique pour les profils expérimentés ; CV Parcoursup, Job Étudiant, Premier Emploi, Lycée Pro, BTS et STMG pour les profils débutants ou scolaires.",
      },
      {
        q: "Puis-je changer de modèle après avoir rempli mes informations ?",
        a: "Oui ! Vous pouvez changer de modèle à tout moment sans perdre aucune information. Cliquez simplement sur un autre modèle dans le sélecteur : le formulaire reste identique, seul le rendu visuel change.",
      },
      {
        q: "Comment choisir le bon modèle ?",
        a: "Utilisez les filtres « Généralistes » et « Débutants » pour affiner votre recherche. Chaque carte affiche un aperçu réel du modèle avec des données fictives. Les badges colorés (Lycée Pro, BTS, STMG…) indiquent le profil cible recommandé.",
      },
    ],
  },
  {
    title: "Aperçu en direct",
    items: [
      {
        q: "Comment fonctionne la prévisualisation en direct ?",
        a: "Sur ordinateur et tablette large, un aperçu de votre CV s'affiche automatiquement à droite du formulaire et se met à jour en temps réel à chaque modification. Sur mobile, appuyez sur « Télécharger le PDF » pour passer à la page d'aperçu avant de télécharger.",
      },
      {
        q: "L'aperçu correspond-il exactement au PDF téléchargé ?",
        a: "Oui, le PDF généré est très fidèle à l'aperçu. Il est produit au format A4 et s'adapte automatiquement à la hauteur du contenu : si votre CV dépasse une page, le PDF sera plus long mais ne coupera aucune information.",
      },
    ],
  },
  {
    title: "Enregistrement et sauvegarde",
    items: [
      {
        q: "Mon CV est-il sauvegardé automatiquement ?",
        a: "Non. Les données que vous saisissez sont conservées uniquement en mémoire vive du navigateur (RAM) pendant votre session. Elles seront perdues si vous fermez l'onglet, rechargez la page ou éteignez votre ordinateur. Pensez à télécharger votre PDF avant de quitter.",
      },
      {
        q: "Puis-je reprendre mon CV plus tard ?",
        a: "Pour l'instant, il n'y a pas de sauvegarde persistante ni de compte utilisateur. Nous vous recommandons de remplir et télécharger votre CV en une seule session. Vous pouvez conserver le PDF téléchargé et repartir des informations qu'il contient lors d'une prochaine visite.",
      },
    ],
  },
  {
    title: "Téléchargement et impression",
    items: [
      {
        q: "Comment télécharger mon CV en PDF ?",
        a: "Cliquez sur le bouton « Télécharger le PDF » en haut ou en bas du formulaire. Vous arriverez sur la page d'aperçu, puis cliquez sur « Télécharger en PDF ». Le fichier sera enregistré directement sur votre appareil.",
      },
      {
        q: "Puis-je imprimer mon CV directement ?",
        a: "Oui. Téléchargez d'abord votre CV en PDF, puis ouvrez-le avec votre visionneuse habituelle (Aperçu sur Mac, Adobe Acrobat, le navigateur, etc.) et imprimez-le. Le document est formaté en A4.",
      },
      {
        q: "Le PDF est-il au format A4 ?",
        a: "Oui, la largeur du PDF correspond toujours à un A4 (210 mm). La hauteur s'adapte automatiquement au contenu pour éviter toute coupure entre les sections.",
      },
    ],
  },
  {
    title: "Compatibilité mobile",
    items: [
      {
        q: "Le site fonctionne-t-il sur téléphone ?",
        a: "Oui, le site est compatible avec les smartphones et les tablettes. Sur mobile, le formulaire s'affiche en plein écran. L'aperçu en direct n'est disponible que sur les écrans larges (ordinateurs et grandes tablettes). Sur téléphone, appuyez sur « Télécharger le PDF » pour voir l'aperçu complet avant de télécharger.",
      },
    ],
  },
  {
    title: "Données et confidentialité",
    items: [
      {
        q: "Mes informations personnelles sont-elles envoyées à un serveur ?",
        a: "Non. Toutes les données que vous saisissez (nom, adresse, e-mail, expériences, compétences…) restent uniquement dans la mémoire de votre navigateur. Elles ne sont jamais transmises à un serveur, jamais stockées dans une base de données et jamais partagées avec un tiers.",
      },
      {
        q: "Le site utilise-t-il des cookies ?",
        a: "Non. Ce site n'installe aucun cookie sur votre appareil. L'outil d'analyse d'audience utilisé (Vercel Analytics) fonctionne sans cookie et ne collecte aucune donnée personnelle identifiable.",
      },
    ],
  },
]

export default function FAQPage({ onBack }) {
  const [openKey, setOpenKey] = useState(null)

  const toggle = key => setOpenKey(openKey === key ? null : key)

  return (
    <div className="flex min-h-screen flex-col bg-cream">
      <InfoPageHeader onBack={onBack} />

      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-10 sm:px-6">
        <div className="mb-8 border-b border-warmtan pb-6">
          <h1 className="editorial-title text-4xl leading-tight text-walnut sm:text-6xl">Foire aux questions</h1>
          <p className="mt-3 max-w-lg leading-relaxed text-espresso">
            Tout ce que vous devez savoir pour créer et télécharger votre CV en quelques minutes.
          </p>
        </div>

        <div className="space-y-5">
          {FAQ_SECTIONS.map((section, si) => (
            <section key={si} className="overflow-hidden rounded-lg border border-warmtan bg-parchment">
              <div className="border-b border-l-4 border-warmtan border-l-vermilion bg-rust-light px-5 py-3.5">
                <h2 className="editorial-title text-xl leading-snug text-walnut sm:text-2xl">{section.title}</h2>
              </div>

              <div className="divide-y divide-warmtan">
                {section.items.map((item, ii) => {
                  const key = `${si}-${ii}`
                  const isOpen = openKey === key
                  return (
                    <div key={ii}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        className="faq-question flex w-full items-start justify-between gap-4 px-5 py-4 text-left hover:bg-cream"
                        onClick={() => toggle(key)}
                      >
                        <span className="text-sm font-bold leading-snug text-walnut">{item.q}</span>
                        <svg
                          aria-hidden="true"
                          className={`mt-0.5 h-4 w-4 shrink-0 text-rust ${isOpen ? 'rotate-180' : ''}`}
                          fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-4 text-sm leading-relaxed text-espresso">
                          {item.a}
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </section>
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-driftwood">
          Une autre question ?{' '}
          <a href="mailto:contact@premiercv.fr" className="font-bold text-rust underline underline-offset-4">
            Contactez-nous
          </a>
        </p>
      </main>
    </div>
  )
}
