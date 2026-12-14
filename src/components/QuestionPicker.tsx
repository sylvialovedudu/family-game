import { useMediaUrl } from '../useMediaUrl'

export function MediaThumb({ id, alt, publicPath }: { id: string; alt: string; publicPath?: string }) {
  const { url, missing } = useMediaUrl(id, publicPath)
  return (
    <div className="thumb">
      {url ? <img src={url} alt={alt} /> : <span>{missing ? '找不到檔案' : '讀取中'}</span>}
    </div>
  )
}

export function QuestionPicker({
  items,
  selected,
  onToggle,
  onAll,
  onNone,
}: {
  items: { id: string; label: string; note: string }[]
  selected: Set<string>
  onToggle: (id: string) => void
  onAll: () => void
  onNone: () => void
}) {
  return (
    <div className="stack">
      <div className="choice-row">
        <button type="button" className="btn ghost" onClick={onAll}>
          全選
        </button>
        <button type="button" className="btn ghost" onClick={onNone}>
          全部不選
        </button>
      </div>
      <div className="picker">
        {items.map((item) => (
          <label key={item.id} className="pick">
            <input type="checkbox" checked={selected.has(item.id)} onChange={() => onToggle(item.id)} />
            <span>
              <strong>{item.label}</strong>
              <span className="meta">{item.note}</span>
            </span>
          </label>
        ))}
      </div>
    </div>
  )
}
