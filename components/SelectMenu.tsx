import React, { forwardRef, useEffect, useId, useRef, useState } from 'react'
import { Check, ChevronDown } from 'lucide-react'

interface SelectMenuProps {
  /** Visible label text; also names the listbox for screen readers. */
  label: string
  options: readonly string[]
  value: string
  onChange: (value: string) => void
  /** Shown in the closed field while nothing is chosen, never in the list. */
  placeholder: string
  error?: string | null
}

/**
 * A dropdown styled like the form's text inputs. A native <select> can't be:
 * the browser draws its open list, and repeats the placeholder as an option.
 *
 * Follows the ARIA select-only combobox pattern: the button keeps focus while
 * the list is open and points at the highlighted option. Keys: Enter, Space or
 * arrows open; arrows, Home, End and typing a letter move; Enter or Space pick;
 * Escape and Tab close.
 */
const SelectMenu = forwardRef<HTMLButtonElement, SelectMenuProps>(
  ({ label, options, value, onChange, placeholder, error }, ref) => {
    const id = useId()
    const [open, setOpen] = useState(false)
    const [active, setActive] = useState(0)
    const rootRef = useRef<HTMLDivElement>(null)

    const openAt = (index: number) => {
      setActive(index)
      setOpen(true)
    }
    const pick = (index: number) => {
      onChange(options[index])
      setOpen(false)
    }

    // A click anywhere else closes the list.
    useEffect(() => {
      if (!open) return
      const close = (e: PointerEvent) => {
        if (!rootRef.current?.contains(e.target as Node)) setOpen(false)
      }
      document.addEventListener('pointerdown', close)
      return () => document.removeEventListener('pointerdown', close)
    }, [open])

    const onKeyDown = (e: React.KeyboardEvent) => {
      const selected = Math.max(0, options.indexOf(value))
      const last = options.length - 1
      if (!open) {
        if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) {
          e.preventDefault()
          openAt(e.key === 'ArrowUp' && !value ? last : selected)
        }
        return
      }
      const move: Record<string, number> = {
        ArrowDown: Math.min(last, active + 1),
        ArrowUp: Math.max(0, active - 1),
        Home: 0,
        End: last
      }
      if (e.key in move) {
        e.preventDefault()
        setActive(move[e.key])
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        pick(active)
      } else if (e.key === 'Escape') {
        e.preventDefault()
        setOpen(false)
      } else if (e.key === 'Tab') {
        setOpen(false)
      } else if (e.key.length === 1 && /\S/.test(e.key)) {
        // Type-ahead: jump to the next option starting with that letter.
        const k = e.key.toLowerCase()
        const order = [...options.keys()].map(i => (active + 1 + i) % options.length)
        const hit = order.find(i => options[i].toLowerCase().startsWith(k))
        if (hit !== undefined) setActive(hit)
      }
    }

    const labelId = `${id}-label`
    const listId = `${id}-list`
    const errorId = `${id}-error`

    return (
      <div className='space-y-2' ref={rootRef}>
        <span
          id={labelId}
          className='block text-[11px] font-black text-gray-400 uppercase tracking-widest ml-1'
        >
          {label}
        </span>
        <div className='relative'>
          <button
            ref={ref}
            type='button'
            role='combobox'
            aria-haspopup='listbox'
            aria-expanded={open}
            aria-controls={listId}
            aria-labelledby={labelId}
            aria-activedescendant={open ? `${id}-opt-${active}` : undefined}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? errorId : undefined}
            onClick={() => (open ? setOpen(false) : openAt(Math.max(0, options.indexOf(value))))}
            onKeyDown={onKeyDown}
            className={`w-full flex items-center justify-between gap-3 bg-[#F8FAFC] border rounded-xl px-5 py-3.5 sm:py-3 text-left text-base sm:text-sm font-medium transition-colors focus:outline-none focus-visible:border-[#207D40] focus-visible:ring-2 focus-visible:ring-[#207D40]/15 ${
              error ? 'border-red-300' : open ? 'border-[#207D40]' : 'border-gray-100'
            }`}
          >
            <span className={value ? 'text-[#111827]' : 'text-gray-400'}>{value || placeholder}</span>
            <ChevronDown
              size={16}
              aria-hidden='true'
              className={`shrink-0 text-gray-400 transition-transform duration-200 motion-reduce:transition-none ${open ? 'rotate-180' : ''}`}
            />
          </button>

          <ul
            id={listId}
            role='listbox'
            aria-labelledby={labelId}
            // Keeps focus on the button, so a click reads like a keyboard pick.
            onMouseDown={e => e.preventDefault()}
            className={`absolute left-0 right-0 top-full mt-2 z-30 bg-white border border-gray-100 rounded-xl p-1.5 shadow-xl shadow-gray-200/70 origin-top transition duration-150 ease-out motion-reduce:transition-none ${
              open ? 'opacity-100 translate-y-0 visible' : 'opacity-0 -translate-y-1 invisible pointer-events-none'
            }`}
          >
            {options.map((option, i) => {
              const isSelected = option === value
              return (
                <li
                  key={option}
                  id={`${id}-opt-${i}`}
                  role='option'
                  aria-selected={isSelected}
                  onPointerMove={() => setActive(i)}
                  onClick={() => pick(i)}
                  className={`flex items-center justify-between gap-3 px-4 py-3 sm:py-2.5 rounded-lg cursor-pointer text-base sm:text-sm transition-colors ${
                    i === active ? 'bg-[#F1F7F2]' : ''
                  } ${isSelected ? 'text-[#207D40] font-bold' : 'text-[#111827] font-medium'}`}
                >
                  {option}
                  {isSelected && <Check size={15} strokeWidth={3} aria-hidden='true' />}
                </li>
              )
            })}
          </ul>
        </div>
        {error && (
          <p id={errorId} className='text-xs font-medium text-red-600 ml-1'>
            {error}
          </p>
        )}
      </div>
    )
  }
)

SelectMenu.displayName = 'SelectMenu'

export default SelectMenu
