import { useState } from 'react'
import { generateRoutine, formatDuration, totalDuration, type TimeOption, type Lang } from '../lib/tokenbreak'
import type { Exercise } from '../data/exercises'

type Screen = 'selector' | 'routine' | 'done'

interface Props {
  lang: Lang
}

const UI = {
  es: {
    hint: '¿Cuánto tiempo tienes?',
    options: [
      { value: 5  as TimeOption, label: '5 minutos',  sub: 'Pausa de sesión' },
      { value: 15 as TimeOption, label: '15 minutos', sub: 'Límite de 5 horas' },
      { value: 30 as TimeOption, label: '30 minutos', sub: 'Límite diario' },
    ],
    of: 'de',
    total: 'en total',
    next: 'Siguiente ejercicio →',
    finish: 'Terminar',
    changeTime: 'Cambiar tiempo',
    doneTitle: 'Sesión completada',
    doneText: 'Tu cuerpo lo aprovechó. Tus tokens también se han reiniciado.',
    newRoutine: 'Nueva rutina',
  },
  en: {
    hint: 'How much time do you have?',
    options: [
      { value: 5  as TimeOption, label: '5 minutes',  sub: 'Session pause' },
      { value: 15 as TimeOption, label: '15 minutes', sub: '5-hour limit' },
      { value: 30 as TimeOption, label: '30 minutes', sub: 'Daily limit' },
    ],
    of: 'of',
    total: 'total',
    next: 'Next exercise →',
    finish: 'Finish',
    changeTime: 'Change time',
    doneTitle: 'Session complete',
    doneText: 'Your body made the most of it. Your tokens are resetting too.',
    newRoutine: 'New routine',
  },
}

const CATEGORY_LABELS: Record<string, Record<Lang, string>> = {
  mobility:  { es: 'Movilidad',    en: 'Mobility' },
  strength:  { es: 'Fuerza',       en: 'Strength' },
  breathing: { es: 'Respiración',  en: 'Breathing' },
  eyes:      { es: 'Ojos',         en: 'Eyes' },
}

export default function TokenBreak({ lang }: Props) {
  const [screen, setScreen]   = useState<Screen>('selector')
  const [routine, setRoutine] = useState<Exercise[]>([])
  const [current, setCurrent] = useState(0)

  const t = UI[lang]

  function start(minutes: TimeOption) {
    setRoutine(generateRoutine(minutes))
    setCurrent(0)
    setScreen('routine')
  }

  function next() {
    if (current + 1 >= routine.length) {
      setScreen('done')
    } else {
      setCurrent(c => c + 1)
    }
  }

  function reset() {
    setScreen('selector')
    setRoutine([])
    setCurrent(0)
  }

  const ex = routine[current]

  return (
    <div style={styles.root}>
      {screen === 'selector' && (
        <div style={styles.selectorWrap}>
          <p style={styles.selectorHint}>{t.hint}</p>
          <div style={styles.optionsGrid}>
            {t.options.map(opt => (
              <button
                key={opt.value}
                style={styles.optionBtn}
                onClick={() => start(opt.value)}
                onMouseEnter={e => Object.assign((e.currentTarget as HTMLElement).style, styles.optionBtnHover)}
                onMouseLeave={e => Object.assign((e.currentTarget as HTMLElement).style, styles.optionBtn)}
              >
                <span style={styles.optionTime}>{opt.label}</span>
                <span style={styles.optionSub}>{opt.sub}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {screen === 'routine' && ex && (
        <div style={styles.routineWrap}>
          <div style={styles.progressBar}>
            <div style={{ ...styles.progressFill, width: `${((current + 1) / routine.length) * 100}%` }} />
          </div>
          <p style={styles.progressLabel}>
            {current + 1} {t.of} {routine.length} · {formatDuration(totalDuration(routine))} {t.total}
          </p>

          <div style={styles.exerciseCard}>
            <span style={styles.categoryBadge}>{CATEGORY_LABELS[ex.category][lang]}</span>
            <h3 style={styles.exerciseName}>{ex.name[lang]}</h3>
            <p style={styles.exerciseDesc}>{ex.description[lang]}</p>
            <p style={styles.exerciseDuration}>{formatDuration(ex.duration)}</p>
            <ul style={styles.cuesList}>
              {ex.cues[lang].map((cue, i) => (
                <li key={i} style={styles.cueItem}>
                  <span style={styles.cueNum}>{i + 1}</span>
                  <span>{cue}</span>
                </li>
              ))}
            </ul>
          </div>

          <button style={styles.nextBtn} onClick={next}
            onMouseEnter={e => Object.assign((e.currentTarget as HTMLElement).style, styles.nextBtnHover)}
            onMouseLeave={e => Object.assign((e.currentTarget as HTMLElement).style, styles.nextBtn)}
          >
            {current + 1 === routine.length ? t.finish : t.next}
          </button>
          <button style={styles.ghostBtn} onClick={reset}>{t.changeTime}</button>
        </div>
      )}

      {screen === 'done' && (
        <div style={styles.doneWrap}>
          <div style={styles.doneIcon}>✓</div>
          <h3 style={styles.doneTitle}>{t.doneTitle}</h3>
          <p style={styles.doneText}>{t.doneText}</p>
          <button style={styles.nextBtn} onClick={reset}
            onMouseEnter={e => Object.assign((e.currentTarget as HTMLElement).style, styles.nextBtnHover)}
            onMouseLeave={e => Object.assign((e.currentTarget as HTMLElement).style, styles.nextBtn)}
          >
            {t.newRoutine}
          </button>
        </div>
      )}
    </div>
  )
}

const styles: Record<string, React.CSSProperties> = {
  root: {
    fontFamily: 'var(--font-sans, "Bricolage Grotesque", sans-serif)',
    color: '#e8e8e8',
    maxWidth: '600px',
    margin: '0 auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  selectorWrap: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  selectorHint: {
    fontSize: '1rem',
    color: '#a0a0a0',
    margin: 0,
    textAlign: 'center',
  },
  optionsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '10px',
  },
  optionBtn: {
    background: '#1a1a1a',
    border: '1px solid #2a2a2a',
    borderRadius: '12px',
    padding: '20px 12px',
    cursor: 'pointer',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '6px',
    transition: 'border-color 0.2s, background 0.2s',
    color: '#e8e8e8',
    fontFamily: 'inherit',
    width: '100%',
  },
  optionBtnHover: {
    background: '#1f1f1f',
    border: '1px solid #5c7ff8',
    borderRadius: '12px',
    padding: '20px 12px',
    cursor: 'pointer',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '6px',
    transition: 'border-color 0.2s, background 0.2s',
    color: '#e8e8e8',
    fontFamily: 'inherit',
    width: '100%',
  },
  optionTime: {
    fontSize: '1.1rem',
    fontWeight: '700',
    color: '#5c7ff8',
  },
  optionSub: {
    fontSize: '0.75rem',
    color: '#a0a0a0',
    textAlign: 'center' as const,
    lineHeight: '1.3',
  },
  routineWrap: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  progressBar: {
    height: '4px',
    background: '#2a2a2a',
    borderRadius: '2px',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    background: '#5c7ff8',
    transition: 'width 0.4s ease',
    borderRadius: '2px',
  },
  progressLabel: {
    fontSize: '0.8rem',
    color: '#a0a0a0',
    margin: 0,
    textAlign: 'center',
  },
  exerciseCard: {
    background: '#141414',
    border: '1px solid #2a2a2a',
    borderRadius: '16px',
    padding: '28px 24px',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  categoryBadge: {
    display: 'inline-block',
    background: 'rgba(92, 127, 248, 0.15)',
    color: '#5c7ff8',
    fontSize: '0.72rem',
    fontWeight: '600',
    letterSpacing: '0.06em',
    textTransform: 'uppercase' as const,
    padding: '4px 10px',
    borderRadius: '20px',
    alignSelf: 'flex-start',
  },
  exerciseName: {
    fontSize: '1.5rem',
    fontWeight: '700',
    margin: 0,
    color: '#ffffff',
  },
  exerciseDesc: {
    fontSize: '0.9rem',
    color: '#a0a0a0',
    margin: 0,
    lineHeight: '1.5',
  },
  exerciseDuration: {
    fontSize: '0.85rem',
    color: '#5c7ff8',
    fontWeight: '600',
    margin: 0,
  },
  cuesList: {
    listStyle: 'none',
    padding: 0,
    margin: '8px 0 0',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  cueItem: {
    display: 'flex',
    gap: '12px',
    alignItems: 'flex-start',
    fontSize: '0.9rem',
    lineHeight: '1.4',
  },
  cueNum: {
    minWidth: '22px',
    height: '22px',
    background: '#2a2a2a',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '0.7rem',
    fontWeight: '700',
    color: '#5c7ff8',
    flexShrink: 0,
    textAlign: 'center' as const,
    lineHeight: '22px',
  },
  nextBtn: {
    background: '#5c7ff8',
    color: '#ffffff',
    border: 'none',
    borderRadius: '10px',
    padding: '14px 28px',
    fontSize: '1rem',
    fontWeight: '600',
    cursor: 'pointer',
    fontFamily: 'inherit',
    transition: 'background 0.2s',
    width: '100%',
  },
  nextBtnHover: {
    background: '#4a6de0',
    color: '#ffffff',
    border: 'none',
    borderRadius: '10px',
    padding: '14px 28px',
    fontSize: '1rem',
    fontWeight: '600',
    cursor: 'pointer',
    fontFamily: 'inherit',
    transition: 'background 0.2s',
    width: '100%',
  },
  ghostBtn: {
    background: 'transparent',
    color: '#606060',
    border: 'none',
    fontSize: '0.85rem',
    cursor: 'pointer',
    fontFamily: 'inherit',
    textAlign: 'center' as const,
    textDecoration: 'underline',
  },
  doneWrap: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '16px',
    padding: '40px 0',
  },
  doneIcon: {
    width: '64px',
    height: '64px',
    background: 'rgba(92, 127, 248, 0.15)',
    border: '2px solid #5c7ff8',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '1.5rem',
    color: '#5c7ff8',
  },
  doneTitle: {
    fontSize: '1.5rem',
    fontWeight: '700',
    margin: 0,
    color: '#ffffff',
  },
  doneText: {
    fontSize: '0.95rem',
    color: '#a0a0a0',
    margin: 0,
    textAlign: 'center',
    maxWidth: '380px',
    lineHeight: '1.5',
  },
}
