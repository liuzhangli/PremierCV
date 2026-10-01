/* ─── Source unique des métadonnées par route ─────────────────────────────────
   Un seul endroit décrit, pour chaque URL prérendue : title, description,
   canonical, Open Graph et JSON-LD. Deux consommateurs :

     · scripts/prerender.mjs — écrit ces balises dans le HTML statique
     · src/utils/usePageMeta.js — les applique lors d'une navigation client

   Les deux lisent le même objet, donc le <head> servi par le fichier statique
   et celui obtenu après navigation interne ne peuvent plus diverger.

   Les routes du générateur (/creer-mon-cv…) sont volontairement absentes :
   elles ne sont pas prérendues. Leur aperçu contient neuf CV de démonstration
   avec des noms fictifs, qu'on ne veut surtout pas figer dans du HTML servi
   à Google.
─────────────────────────────────────────────────────────────────────────── */
import { SEO_PAGES, SEO_PAGE_LABELS } from './seoPages'

export const SITE_URL = 'https://premiercv.fr'
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.png`

/* ── JSON-LD des pages SEO ────────────────────────────────────────────────
   Repris tel quel de l'ancien usePageMeta : FAQPage + fil d'Ariane.
─────────────────────────────────────────────────────────────────────────── */
function faqSchema(data) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: data.faq.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  }
}

function breadcrumbSchema(data, url) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Accueil', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: SEO_PAGE_LABELS[data.slug] ?? data.h1, item: url },
    ],
  }
}

/* ── Accueil ──────────────────────────────────────────────────────────────
   jsonLd: null signifie « garder les blocs déjà présents dans index.html »
   (WebApplication + FAQPage du site). Les autres routes les remplacent, pour
   ne pas servir deux FAQPage contradictoires sur une même URL.
─────────────────────────────────────────────────────────────────────────── */
const HOME = {
  path: '/',
  title: 'Crée ton CV gratuitement et sans inscription',
  description:
    'Crée ton premier CV en quelques minutes. 9 modèles gratuits adaptés aux lycéens, BTS, alternance et premier emploi. Sans inscription, téléchargement PDF immédiat.',
  canonical: `${SITE_URL}/`,
  ogTitle: 'Crée ton CV gratuitement et sans inscription',
  ogDescription:
    'Crée ton premier CV en quelques minutes. 9 modèles gratuits pour lycéens, BTS, alternance et premier emploi. Sans inscription, PDF immédiat.',
  ogImage: DEFAULT_OG_IMAGE,
  jsonLd: null,
  changefreq: 'monthly',
  priority: '1.0',
}

/* ── Galerie d'exemples ───────────────────────────────────────────────────
   Le canonical pointait jusqu'ici vers l'accueil, faute d'être remplacé par
   la page : inoffensif tant que tout était injecté côté client, mais figé
   dans du HTML statique cela revient à demander à Google de désindexer la
   page au profit de l'accueil. Il pointe désormais vers elle-même.
─────────────────────────────────────────────────────────────────────────── */
const EXEMPLES = {
  path: '/exemples-cv',
  title: 'Exemples de CV gratuits pour débutants – Tous nos guides | PremierCV',
  description:
    'Retrouve tous nos guides et exemples de CV gratuits : lycéen, BTS, alternance, Parcoursup, premier emploi et plus. Crée le tien en quelques minutes.',
  canonical: `${SITE_URL}/exemples-cv`,
  ogTitle: 'Exemples de CV gratuits pour débutants – Tous nos guides | PremierCV',
  ogDescription:
    'Retrouve tous nos guides et exemples de CV gratuits : lycéen, BTS, alternance, Parcoursup, premier emploi et plus. Crée le tien en quelques minutes.',
  ogImage: DEFAULT_OG_IMAGE,
  jsonLd: [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Accueil', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Exemples de CV', item: `${SITE_URL}/exemples-cv` },
      ],
    },
  ],
  changefreq: 'monthly',
  priority: '0.9',
}

/* ── Pages SEO ─────────────────────────────────────────────────────────── */
const seoRoutes = SEO_PAGES.map(data => {
  const url = `${SITE_URL}/${data.slug}`
  return {
    path: `/${data.slug}`,
    title: data.title,
    description: data.description,
    canonical: url,
    ogTitle: data.title,
    ogDescription: data.description,
    ogImage: DEFAULT_OG_IMAGE,
    jsonLd: [faqSchema(data), breadcrumbSchema(data, url)],
    changefreq: 'monthly',
    priority: '0.9',
  }
})

/** Toutes les routes à prérendre et à publier au sitemap. */
export const ROUTE_META = [HOME, EXEMPLES, ...seoRoutes]

export const ROUTE_META_BY_PATH = Object.fromEntries(
  ROUTE_META.map(r => [r.path, r])
)

/** Métadonnées d'une route, ou celles de l'accueil en secours. */
export function getRouteMeta(path) {
  const clean = path !== '/' && path.endsWith('/') ? path.slice(0, -1) : path
  return ROUTE_META_BY_PATH[clean] ?? HOME
}
