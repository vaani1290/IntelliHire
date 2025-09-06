import React from 'react'

export default function InterviewPrepLibrary() {
  const [items, setItems] = React.useState<any[]>(() => {
    try {
      return JSON.parse(localStorage.getItem('jr_prep_all') || '[]')
    } catch {
      return []
    }
  })

  function clearAll() {
    localStorage.removeItem('jr_prep_all')
    setItems([])
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="font-semibold">Interview Prep Library</h3>
        <button className="px-3 py-1 bg-red-500 text-white rounded" onClick={clearAll}>Clear Library</button>
      </div>

      {!items.length && <div className="text-sm text-gray-500">No saved sets yet. Generate from a job and save.</div>}

      {items.map((it, idx) => (
        <div key={idx} className="border rounded p-3 bg-white">
          <div className="font-medium">{it.job?.title} · {it.job?.company}</div>
          <div className="text-xs text-gray-500">{new Date(it.ts).toLocaleString()}</div>
          <ol className="list-decimal pl-5 mt-2 text-sm space-y-1">
            {it.questions?.map((q:string, i:number) => <li key={i}>{q}</li>)}
          </ol>
        </div>
      ))}
    </div>
  )
}
