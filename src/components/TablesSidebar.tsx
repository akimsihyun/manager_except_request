'use client'

import { useEffect, useState } from 'react'

interface Props {
  onSelectTable: (table: string) => void
}

export default function TablesSidebar({ onSelectTable }: Props) {
  const [tables, setTables] = useState<string[]>([])
  const [loading, setLoading] = useState(false)
  const [open, setOpen] = useState(true)

  useEffect(() => {
    setLoading(true)
    fetch('/api/tables')
      .then((r) => r.json())
      .then((d) => {
        if (d.data) {
          // API returns rows — extract table name from first column
          const names = (d.data as Record<string, unknown>[]).map(
            (row) => Object.values(row)[0] as string
          )
          setTables(names)
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="w-8 flex items-center justify-center bg-gray-900 border-r border-gray-800 text-gray-500 hover:text-gray-300 text-lg"
        title="테이블 목록 열기"
      >
        ›
      </button>
    )
  }

  return (
    <aside className="w-52 shrink-0 flex flex-col bg-gray-900 border-r border-gray-800">
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-800">
        <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Tables</span>
        <button onClick={() => setOpen(false)} className="text-gray-600 hover:text-gray-300 text-sm">
          ‹
        </button>
      </div>
      <div className="flex-1 overflow-y-auto py-2">
        {loading && <p className="px-4 py-2 text-xs text-gray-600">로딩 중...</p>}
        {!loading && tables.length === 0 && (
          <p className="px-4 py-2 text-xs text-gray-600">테이블 없음</p>
        )}
        {tables.map((t) => (
          <button
            key={t}
            onClick={() => onSelectTable(t)}
            className="w-full text-left px-4 py-1.5 text-sm text-gray-300 hover:bg-gray-800 hover:text-white font-mono truncate"
          >
            {t}
          </button>
        ))}
      </div>
    </aside>
  )
}
