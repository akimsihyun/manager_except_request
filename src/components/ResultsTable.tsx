'use client'

import { useMemo, useState } from 'react'
import type { QueryResult } from '@/app/page'

interface Props {
  result: QueryResult
}

export default function ResultsTable({ result }: Props) {
  const [search, setSearch] = useState('')

  const columns = useMemo(() => {
    if (!result.data.length) return []
    return Object.keys(result.data[0])
  }, [result.data])

  const filtered = useMemo(() => {
    if (!search.trim()) return result.data
    const q = search.toLowerCase()
    return result.data.filter((row) =>
      Object.values(row).some((v) => String(v ?? '').toLowerCase().includes(q))
    )
  }, [result.data, search])

  const numericStats = useMemo(() => {
    if (!result.data.length) return {}
    const stats: Record<string, { min: number; max: number; avg: number; sum: number }> = {}
    for (const col of columns) {
      const values = result.data.map((r) => Number(r[col])).filter((v) => !isNaN(v) && isFinite(v))
      if (values.length > 0) {
        stats[col] = {
          min: Math.min(...values),
          max: Math.max(...values),
          avg: values.reduce((a, b) => a + b, 0) / values.length,
          sum: values.reduce((a, b) => a + b, 0),
        }
      }
    }
    return stats
  }, [result.data, columns])

  if (!result.data.length) {
    return (
      <div className="bg-gray-900 rounded-xl border border-gray-800 p-6 text-center text-gray-500 text-sm">
        결과 없음 · {result.executionTime}
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-3 flex-1 min-h-0">
      {/* Stats bar */}
      <div className="flex items-center gap-4 text-xs text-gray-500">
        <span className="text-gray-300 font-medium">{result.rowCount.toLocaleString()}행</span>
        <span>{result.executionTime}</span>
        <span>{columns.length}열</span>
        {search && <span className="text-blue-400">필터: {filtered.length}행</span>}
        <div className="ml-auto">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="결과 검색..."
            className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-1 text-xs text-gray-200 placeholder-gray-600 focus:outline-none focus:border-blue-600 w-48"
          />
        </div>
      </div>

      {/* Numeric stats */}
      {Object.keys(numericStats).length > 0 && (
        <div className="flex gap-2 flex-wrap">
          {Object.entries(numericStats).map(([col, s]) => (
            <div key={col} className="bg-gray-900 border border-gray-800 rounded-lg px-3 py-2 text-xs">
              <div className="text-gray-400 mb-1 font-mono">{col}</div>
              <div className="flex gap-3 text-gray-300">
                <span>최소 <b>{fmt(s.min)}</b></span>
                <span>최대 <b>{fmt(s.max)}</b></span>
                <span>평균 <b>{fmt(s.avg)}</b></span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Table */}
      <div className="flex-1 overflow-auto rounded-xl border border-gray-800 bg-gray-900">
        <table className="w-full text-xs">
          <thead className="sticky top-0 bg-gray-850 z-10">
            <tr className="bg-gray-800">
              <th className="px-3 py-2 text-left text-gray-500 font-normal w-10">#</th>
              {columns.map((col) => (
                <th key={col} className="px-3 py-2 text-left text-gray-400 font-medium whitespace-nowrap">
                  {col}
                  {numericStats[col] && <span className="ml-1 text-blue-500 text-[10px]">123</span>}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((row, i) => (
              <tr key={i} className="border-t border-gray-800 hover:bg-gray-800/50">
                <td className="px-3 py-1.5 text-gray-600 select-none">{i + 1}</td>
                {columns.map((col) => (
                  <td key={col} className="px-3 py-1.5 text-gray-300 font-mono whitespace-nowrap max-w-xs truncate">
                    {row[col] === null || row[col] === undefined ? (
                      <span className="text-gray-600 italic">null</span>
                    ) : (
                      String(row[col])
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function fmt(n: number): string {
  if (Math.abs(n) >= 1_000_000) return (n / 1_000_000).toFixed(2) + 'M'
  if (Math.abs(n) >= 1_000) return (n / 1_000).toFixed(1) + 'K'
  return Number.isInteger(n) ? String(n) : n.toFixed(2)
}
