'use client'

import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'

import { ChevronDown } from './Icons'

export type SelectOption = { value: string; label: string }

// The list shows five options at a time and scrolls for the rest.
const VISIBLE_OPTIONS = 5
const OPTION_HEIGHT = 40 // py-2.5 + 20px line
const LIST_CHROME = 10 // py-1 + 1px borders

/** Styled dropdown (select-only combobox) so the open list matches the site. Keys: arrows, Home/End, Enter, Esc, type-ahead. */
export function Select({
  label,
  value,
  onChange,
  options,
  className = '',
}: {
  label: string
  value: string
  onChange: (value: string) => void
  options: SelectOption[]
  className?: string
}) {
  const id = useId()
  const rootRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const listRef = useRef<HTMLUListElement>(null)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const [flip, setFlip] = useState(false)

  const selectedIndex = Math.max(0, options.findIndex((o) => o.value === value))

  // Open upwards when there is not enough room below the control (and more above).
  const place = () => {
    const r = buttonRef.current?.getBoundingClientRect()
    if (!r) return
    const needed = Math.min(options.length, VISIBLE_OPTIONS) * OPTION_HEIGHT + LIST_CHROME + 8
    const below = window.innerHeight - r.bottom
    setFlip(below < needed && r.top > below)
  }

  const show = () => {
    place()
    setActive(selectedIndex)
    setOpen(true)
  }
  const choose = (i: number) => {
    onChange(options[i].value)
    setOpen(false)
    buttonRef.current?.focus()
  }

  // Close on outside click; keep the open/flip direction right while the page scrolls or resizes.
  useEffect(() => {
    if (!open) return
    const onDown = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onDown)
    window.addEventListener('scroll', place, true)
    window.addEventListener('resize', place)
    return () => {
      document.removeEventListener('mousedown', onDown)
      window.removeEventListener('scroll', place, true)
      window.removeEventListener('resize', place)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  // Keep the highlighted option in view in long lists.
  useEffect(() => {
    if (open) listRef.current?.children[active]?.scrollIntoView({ block: 'nearest' })
  }, [open, active])

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const last = options.length - 1
    if (!open) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) {
        e.preventDefault()
        show()
      }
      return
    }
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault()
        setActive((i) => Math.min(i + 1, last))
        break
      case 'ArrowUp':
        e.preventDefault()
        setActive((i) => Math.max(i - 1, 0))
        break
      case 'Home':
        e.preventDefault()
        setActive(0)
        break
      case 'End':
        e.preventDefault()
        setActive(last)
        break
      case 'Enter':
      case ' ':
        e.preventDefault()
        choose(active)
        break
      case 'Escape':
        e.preventDefault()
        setOpen(false)
        break
      case 'Tab':
        setOpen(false)
        break
      default:
        if (e.key.length === 1) {
          const ch = e.key.toLowerCase()
          const from = [...options.keys()].filter((i) => i > active).concat([...options.keys()])
          const hit = from.find((i) => options[i].label.toLowerCase().startsWith(ch))
          if (hit !== undefined) setActive(hit)
        }
    }
  }

  return (
    <div ref={rootRef} className={`relative flex min-w-0 flex-col gap-1 ${className}`}>
      <span id={`${id}-label`} className="text-[13px]/[18px] font-medium tracking-[0.1px] text-muted">
        {label}
      </span>
      <div className="relative">
      <button
        ref={buttonRef}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-labelledby={`${id}-label ${id}-value`}
        aria-activedescendant={open ? `${id}-opt-${active}` : undefined}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={onKeyDown}
        className={`relative block h-11 w-full cursor-pointer rounded-sm border bg-card py-0 pl-4 pr-10 text-left text-[14px]/5 text-ink transition-colors hover:bg-surface/60 ${
          open ? 'border-accent' : 'border-line'
        }`}
      >
        <span id={`${id}-value`} className="block truncate">
          {options[selectedIndex]?.label}
        </span>
        <ChevronDown
          className={`pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 transition-transform ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {open && (
        <ul
          ref={listRef}
          id={`${id}-list`}
          role="listbox"
          aria-labelledby={`${id}-label`}
          className={`absolute left-0 z-30 max-h-52.5 w-full scroll-soft overflow-auto rounded-sm border border-line bg-card py-1 shadow-[0_8px_24px_rgba(36,33,31,0.12)] ${
            flip ? 'bottom-full mb-1' : 'top-full mt-1'
          }`}
        >
          {options.map((o, i) => {
            const selected = i === selectedIndex
            return (
              <li
                key={o.value}
                id={`${id}-opt-${i}`}
                role="option"
                aria-selected={selected}
                onMouseEnter={() => setActive(i)}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => choose(i)}
                className={`flex cursor-pointer items-center justify-between gap-2 px-4 py-2.5 text-[14px]/5 ${
                  i === active ? 'bg-surface' : ''
                } ${selected ? 'font-medium text-accent' : 'text-ink'}`}
              >
                <span className="truncate">{o.label}</span>
                {selected && (
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden className="shrink-0">
                    <path d="M2.5 7.5L5.5 10.5L11.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </li>
            )
          })}
        </ul>
      )}
      </div>
    </div>
  )
}
