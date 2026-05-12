'use client'

import { useRef, KeyboardEvent } from 'react'

interface Props {
  query: string
  onChange: (v: string) => void
  onRun: (sql: string) => void
  loading: boolean
}

export default function QueryEditor({ query, onChange, onRun, loading }: Props) {
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault()
      if (!loading) onRun(query.trim())
    }
    // Tab → 2 spaces
    if (e.key === 'Tab') {
      e.preventDefault()
      const el = e.currentTarget
      const start = el.selectionStart
      const end = el.selectionEnd
      const next = query.substring(0, start) + '  ' + query.substring(end)
      onChange(next)
      requestAnimationFrame(() => {
        el.selectionStart = el.selectionEnd = start + 2
      })
    }
  }

  return (
    <div className="flex flex-col gap-2 bg-gray-900 rounded-xl border border-gray-800 p-4">
      <textarea
        ref={textareaRef}
        value={query}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        rows={6}
        spellCheck={false}
        className="w-full bg-transparent resize-none font-mono text-sm text-gray-100 placeholder-gray-600 focus:outline-none"
        placeholder="SELECT * FROM table LIMIT 100"
      />
      <div className="flex items-center justify-between border-t border-gray-800 pt-3">
        <span className="text-xs text-gray-600">Ctrl+Enter 로 실행</span>
        <button
          onClick={() => onRun(query.trim())}
          disabled={loading || !query.trim()}
          className="px-4 py-1.5 bg-blue-600 hover:bg-blue-500 disabled:opacity-40 disabled:cursor-not-allowed rounded-lg text-sm font-medium transition-colors"
        >
          {loading ? '실행 중...' : '실행'}
        </button>
      </div>
    </div>
  )
}
