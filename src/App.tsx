import { useState } from 'react'
import TokenBreak from './components/TokenBreak'
import type { Lang } from './lib/tokenbreak'

export default function App() {
  const [lang, setLang] = useState<Lang>('en')

  return (
    <div style={styles.layout}>
      <header style={styles.header}>
        <span style={styles.logo}>TokenBreak</span>
        <button
          style={styles.langBtn}
          onClick={() => setLang(l => l === 'en' ? 'es' : 'en')}
        >
          {lang === 'en' ? 'ES' : 'EN'}
        </button>
      </header>

      <main style={styles.main}>
        <div style={styles.hero}>
          <h1 style={styles.title}>
            {lang === 'en'
              ? 'Move while Claude resets'
              : 'Muévete mientras Claude se reinicia'}
          </h1>
          <p style={styles.subtitle}>
            {lang === 'en'
              ? 'Token limit hit? Turn your wait into a workout. No equipment, no gym.'
              : '¿Límite de tokens alcanzado? Convierte la espera en ejercicio. Sin equipamiento, sin gimnasio.'}
          </p>
        </div>

        <TokenBreak lang={lang} />
      </main>

      <footer style={styles.footer}>
        <a
          href="https://andresbuonaiuto.com"
          target="_blank"
          rel="noopener noreferrer"
          style={styles.footerLink}
        >
          andresbuonaiuto.com
        </a>
        <span style={styles.footerSep}>·</span>
        <a
          href="https://github.com/andresbuonaiuto/tokenbreak"
          target="_blank"
          rel="noopener noreferrer"
          style={styles.footerLink}
        >
          GitHub
        </a>
      </footer>
    </div>
  )
}

const styles: Record<string, React.CSSProperties> = {
  layout: {
    minHeight: '100dvh',
    display: 'flex',
    flexDirection: 'column',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '20px 24px',
    borderBottom: '1px solid #1e1e1e',
  },
  logo: {
    fontSize: '1rem',
    fontWeight: '700',
    color: '#5c7ff8',
    letterSpacing: '-0.01em',
  },
  langBtn: {
    background: 'transparent',
    border: '1px solid #2a2a2a',
    borderRadius: '6px',
    color: '#a0a0a0',
    fontSize: '0.75rem',
    fontWeight: '600',
    padding: '4px 10px',
    cursor: 'pointer',
    fontFamily: 'inherit',
    letterSpacing: '0.05em',
  },
  main: {
    flex: 1,
    maxWidth: '640px',
    width: '100%',
    margin: '0 auto',
    padding: '48px 24px 40px',
    display: 'flex',
    flexDirection: 'column',
    gap: '40px',
  },
  hero: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  title: {
    fontSize: 'clamp(1.6rem, 4vw, 2.2rem)',
    fontWeight: '700',
    margin: 0,
    letterSpacing: '-0.02em',
    lineHeight: '1.15',
    color: '#ffffff',
  },
  subtitle: {
    fontSize: '1rem',
    color: '#a0a0a0',
    margin: 0,
    lineHeight: '1.6',
  },
  footer: {
    display: 'flex',
    justifyContent: 'center',
    gap: '8px',
    padding: '20px 24px',
    borderTop: '1px solid #1e1e1e',
    fontSize: '0.8rem',
    color: '#404040',
  },
  footerLink: {
    color: '#404040',
    textDecoration: 'none',
  },
  footerSep: {
    color: '#2a2a2a',
  },
}
