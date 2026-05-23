/* Shared card wrapper used by all form sections */
export default function SectionCard({ icon, title, subtitle, children }) {
  return (
    <section className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      {/* Card header */}
      <div className="px-6 py-4 bg-gradient-to-r from-gray-50 to-white border-b border-gray-100 flex items-start gap-3">
        <span className="text-xl mt-0.5">{icon}</span>
        <div>
          <h3 className="font-semibold text-gray-900 text-base">{title}</h3>
          {subtitle && <p className="text-xs text-gray-400 mt-0.5">{subtitle}</p>}
        </div>
      </div>
      {/* Card body */}
      <div className="p-6">{children}</div>
    </section>
  )
}
