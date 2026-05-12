'use client'

import { useState, useCallback } from 'react'
import QueryEditor from '@/components/QueryEditor'
import ResultsTable from '@/components/ResultsTable'
import TablesSidebar from '@/components/TablesSidebar'

export interface QueryResult {
  success: boolean
  data: Record<string, unknown>[]
  rowCount: number
  executionTime: string
  error?: string
}

export default function Home() {
  const [result, setResult] = useState<QueryResult | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [query, setQuery] = useState('SELECT * FROM ')

  const runQuery = useCallback(async (sql: string) => {
    setLoading(true)
    setError(null)
    setResult(null)
    try {
      const res = await fetch('/api/query', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: sql }),
      })
      const data: QueryResult = await res.json()
      if (!res.ok || !data.success) {
        setError(data.error ?? `HTTP ${res.status}`)
      } else {
        setResult(data)
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Network error')
    } finally {
      setLoading(false)
    }
  }, [])

  return (
    <div className="flex h-screen overflow-hidden">
      <TablesSidebar onSelectTable={(table) => setQuery(`SELECT * FROM ${table} LIMIT 100`)} />

      <main className="flex flex-col flex-1 overflow-hidden p-4 gap-4">
        <header className="flex items-center gap-3">
          <h1 className="text-xl font-bold text-white">Plab Data Query</h1>
          <span className="text-xs text-gray-500">읽기 전용 · SELECT / SHOW / DESCRIBE / EXPLAIN</span>
        </header>

        <QueryEditor query={query} onChange={setQuery} onRun={runQuery} loading={loading} />

        {error && (
          <div className="bg-red-900/40 border border-red-700 rounded-lg px-4 py-3 text-red-300 text-sm">
            {error}
          </div>
        )}

        {result && <ResultsTable result={result} />}

        {!result && !error && !loading && (
          <div className="flex-1 flex items-center justify-center text-gray-600 text-sm">
            쿼리를 입력하고 실행하세요 (Ctrl+Enter)
          </div>
        )}

        {loading && (
          <div className="flex-1 flex items-center justify-center gap-2 text-gray-400 text-sm">
            <span className="animate-spin">⟳</span> 실행 중...
          </div>
        )}
      </main>
    </div>
  )
}
