import React from 'react'

type Props = {
  value: string[]
  onChange: (arr: string[]) => void
}

export default function TagInput({ value, onChange }: Props) {
  const [text, setText] = React.useState('')

  function add() {
    const v = text.trim()
    if (!v) return
    onChange(Array.from(new Set([...value, v])))
    setText('')
  }

  return (
    <div>
      <div className="flex gap-2">
        <input value={text} onChange={e => setText(e.target.value)} onKeyDown={e => e.key === 'Enter' && add()} className="border p-2 rounded flex-1" placeholder="e.g., Frontend, Full-Stack" />
        <button className="px-3 py-2 bg-gray-700 text-white rounded" onClick={add}>Add</button>
      </div>

      <div className="flex flex-wrap gap-2 mt-2">
        {value.map(v => (
          <span key={v} className="px-2 py-1 bg-gray-100 rounded text-sm flex items-center gap-2">
            {v}
            <button onClick={() => onChange(value.filter(x => x !== v))}>✕</button>
          </span>
        ))}
      </div>
    </div>
  )
}
