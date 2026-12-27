import { useRef, useState } from 'react'
import { FEEDBACK_FEATURES, FEEDBACK_PROFILES, FEEDBACK_MAX_LENGTH } from '../data/feedback'

const INPUT_CLASS = 'w-full rounded-lg border border-warmtan bg-white px-3 py-2 text-sm text-walnut focus:border-rust-dark focus:outline-none focus:ring-1 focus:ring-rust-dark'
const RATINGS = [1, 2, 3, 4, 5]

export default function CVFeedbackForm({ onClose }) {
  const lastAttempt = useRef(null)
  const sending = useRef(false)
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')

  const submit = async event => {
    event.preventDefault()
    if (sending.current) return

    const fields = new FormData(event.currentTarget)
    const answers = {
      rating: fields.has('rating') ? Number(fields.get('rating')) : null,
      features: fields.getAll('features'),
      profile: fields.get('profile'),
      suggestion: fields.get('suggestion').trim(),
      website: fields.get('website'),
    }

    if (answers.rating === null && !answers.features.length && !answers.profile && !answers.suggestion) {
      setError('Réponds à au moins une question pour envoyer ton avis.')
      return
    }

    const payload = JSON.stringify(answers)
    if (lastAttempt.current?.payload !== payload) {
      lastAttempt.current = { payload, id: crypto.randomUUID() }
    }

    sending.current = true
    setStatus('sending')
    setError('')
    try {
      const response = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...answers, id: lastAttempt.current.id }),
      })
      const result = await response.json()
      if (!response.ok || result.saved !== true) throw new Error('Avis non enregistré')
      setStatus('sent')
    } catch {
      setError('Ton avis n’a pas pu être enregistré. Tu peux réessayer.')
      setStatus('idle')
    } finally {
      sending.current = false
    }
  }

  if (status === 'sent') {
    return (
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-warmtan pt-4">
        <p role="status" className="text-sm font-semibold text-walnut">Merci ! Ton avis a bien été enregistré.</p>
        <button type="button" className="btn-secondary" onClick={onClose} autoFocus>Fermer</button>
      </div>
    )
  }

  return (
    <form onSubmit={submit} aria-busy={status === 'sending'} className="mt-4 border-t border-warmtan pt-4">
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <h3 className="text-lg font-extrabold text-walnut">Donne ton avis</h3>
        <span className="text-xs font-semibold text-espresso">Facultatif</span>
      </div>

      <fieldset disabled={status === 'sending'} className="mt-3 min-w-0 space-y-3.5">
        <fieldset className="min-w-0">
          <legend className="text-sm font-bold text-walnut">Quelle note donnes-tu au site ?</legend>
          <div className="mt-2 grid grid-cols-5 gap-2">
            {RATINGS.map(rating => (
              <label key={rating} className="relative cursor-pointer">
                <input type="radio" name="rating" value={rating} aria-label={`${rating} sur 5`} className="peer sr-only" />
                <span className="flex min-h-10 items-center justify-center rounded-lg border border-warmtan bg-white text-sm font-bold text-walnut transition-colors hover:border-rust-dark peer-checked:border-rust-dark peer-checked:bg-rust-dark peer-checked:text-white peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-rust-dark">
                  {rating}
                </span>
              </label>
            ))}
          </div>
          <p aria-hidden="true" className="mt-1 flex justify-between gap-2 text-xs text-espresso">
            <span>Pas satisfait</span><span>Très satisfait</span>
          </p>
        </fieldset>

        <fieldset className="min-w-0">
          <legend className="text-sm font-bold text-walnut">Quelles fonctionnalités as-tu utilisées ?</legend>
          <div className="mt-1.5 space-y-1">
            {FEEDBACK_FEATURES.map(([value, label]) => (
              <label key={value} className="flex cursor-pointer items-start gap-2.5 py-0.5 text-sm leading-snug text-espresso">
                <input type="checkbox" name="features" value={value} className="mt-0.5 h-4 w-4 shrink-0 accent-rust-dark" />
                {label}
              </label>
            ))}
          </div>
        </fieldset>

        <label className="block text-sm font-bold text-walnut">
          Quel est ton profil ?
          <select name="profile" defaultValue="" className={`${INPUT_CLASS} mt-1.5 font-normal`}>
            <option value="">Choisir un profil</option>
            {FEEDBACK_PROFILES.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select>
        </label>

        <label className="block text-sm font-bold text-walnut">
          Que pourrait-on améliorer ?
          <textarea
            name="suggestion"
            rows={2}
            maxLength={FEEDBACK_MAX_LENGTH}
            placeholder="Ta suggestion"
            aria-describedby="avis-donnees"
            className={`${INPUT_CLASS} mt-1.5 block resize-y font-normal`}
          />
        </label>
        <p id="avis-donnees" className="text-xs leading-snug text-espresso">
          Évite d’indiquer ton nom ou tes coordonnées dans la suggestion.
        </p>

        <div hidden>
          <label>Site web <input name="website" tabIndex={-1} autoComplete="off" /></label>
        </div>
      </fieldset>

      {error && <p role="alert" className="mt-3 text-sm font-semibold text-rust-dark">{error}</p>}

      <div className="mt-4 flex flex-wrap items-center justify-end gap-3">
        <button type="button" onClick={onClose} className="min-h-11 px-2 text-sm font-bold text-espresso hover:text-rust-dark">
          Passer
        </button>
        <button
          type="submit"
          disabled={status === 'sending'}
          className="min-h-11 rounded-lg bg-rust-dark px-4 py-2 text-sm font-bold text-white hover:bg-walnut focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rust-dark disabled:opacity-60"
        >
          {status === 'sending' ? 'Envoi…' : 'Envoyer mon avis'}
        </button>
      </div>
    </form>
  )
}
