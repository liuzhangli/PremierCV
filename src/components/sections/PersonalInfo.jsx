import SectionCard from './SectionCard'

const input = 'w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent focus:bg-white transition-all duration-200'
const label = 'block text-sm font-medium text-gray-700 mb-1.5'

export default function PersonalInfo({ data, onChange }) {
  const set = (field, value) => onChange({ ...data, [field]: value })

  return (
    <SectionCard icon="👤" title="Informations personnelles">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={label}>Prénom <Required /></label>
          <input
            type="text"
            className={input}
            placeholder="Marie"
            value={data.firstName}
            onChange={e => set('firstName', e.target.value)}
          />
        </div>

        <div>
          <label className={label}>Nom <Required /></label>
          <input
            type="text"
            className={input}
            placeholder="Dupont"
            value={data.lastName}
            onChange={e => set('lastName', e.target.value)}
          />
        </div>

        <div className="sm:col-span-2">
          <label className={label}>Titre du poste</label>
          <input
            type="text"
            className={input}
            placeholder="Développeuse Full-Stack · Chef de projet digital"
            value={data.title}
            onChange={e => set('title', e.target.value)}
          />
        </div>

        <div>
          <label className={label}>Adresse e-mail</label>
          <input
            type="email"
            className={input}
            placeholder="marie.dupont@email.fr"
            value={data.email}
            onChange={e => set('email', e.target.value)}
          />
        </div>

        <div>
          <label className={label}>Téléphone</label>
          <input
            type="tel"
            className={input}
            placeholder="+33 6 12 34 56 78"
            value={data.phone}
            onChange={e => set('phone', e.target.value)}
          />
        </div>

        <div>
          <label className={label}>Ville</label>
          <input
            type="text"
            className={input}
            placeholder="Paris, France"
            value={data.city}
            onChange={e => set('city', e.target.value)}
          />
        </div>

        <div>
          <label className={label}>
            Profil LinkedIn{' '}
            <span className="text-gray-400 font-normal">(optionnel)</span>
          </label>
          <input
            type="url"
            className={input}
            placeholder="linkedin.com/in/marie-dupont"
            value={data.linkedin}
            onChange={e => set('linkedin', e.target.value)}
          />
        </div>
      </div>
    </SectionCard>
  )
}

function Required() {
  return <span className="text-indigo-500 ml-0.5">*</span>
}
