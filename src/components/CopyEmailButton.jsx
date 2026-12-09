import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import styles from './CopyEmailButton.module.css'

export default function CopyEmailButton({ email }) {
  const [state, setState] = useState('idle')

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setState('copied')
    } catch {
      setState('failed')
    }
    window.setTimeout(() => setState('idle'), 2200)
  }

  return (
    <button type="button" className={styles.button} onClick={copy}>
      {state === 'copied' ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
      <span aria-live="polite">
        {state === 'copied' ? 'Email copié' : state === 'failed' ? 'Copie impossible' : 'Copier l’email'}
      </span>
    </button>
  )
}
