import SectionCard from './SectionCard'

export default function Summary({ data, onChange }) {
  return (
    <SectionCard
      title="Résumé professionnel"
      subtitle="Quelques lignes pour vous présenter et mettre en valeur votre profil"
    >
      <textarea
        rows={5}
        className="w-full px-3.5 py-2.5 bg-parchment border border-warmtan rounded-xl text-sm text-walnut placeholder-driftwood focus:outline-none focus:ring-2 focus:ring-rust focus:border-transparent focus:bg-white transition-all duration-200 resize-none"
        placeholder="Développeuse Full-Stack passionnée avec 5 ans d'expérience dans la conception d'applications web scalables. Spécialisée en React et Node.js, je suis reconnue pour ma capacité à livrer des solutions de qualité dans les délais impartis…"
        value={data}
        onChange={e => onChange(e.target.value)}
      />
      <p className="mt-2 text-xs text-driftwood">{data.length} caractères</p>
    </SectionCard>
  )
}
