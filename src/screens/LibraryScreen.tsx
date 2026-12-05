import { useMemo, useState } from 'react'
import { Button } from '../components/Button'
import { MediaThumb } from '../components/QuestionPicker'
import { Field } from '../components/Scoreboard'
import { useGameState } from '../state'
import {
  cleanHints,
  DECADE_LABEL,
  DECADES,
  type Decade,
  type PictureKind,
  type Question,
} from '../types'

type LibraryTab = PictureKind | 'song'

const TABS: { id: LibraryTab; label: string }[] = [
  { id: 'tvb', label: 'TVB 劇集' },
  { id: 'hongkong', label: '舊時香港' },
  { id: 'song', label: '歌曲' },
]

export function LibraryScreen({
  initialTab,
  onBack,
}: {
  initialTab: LibraryTab
  onBack: () => void
}) {
  const { questions, saveQuestion, deleteQuestion } = useGameState()
  const [tab, setTab] = useState<LibraryTab>(initialTab)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [answer, setAnswer] = useState('')
  const [title, setTitle] = useState('')
  const [artist, setArtist] = useState('')
  const [decade, setDecade] = useState<Decade>('1980')
  const [hints, setHints] = useState(['', '', ''])
  const [file, setFile] = useState<File | null>(null)
  const [existingMediaId, setExistingMediaId] = useState<string | null>(null)
  const [existingFileName, setExistingFileName] = useState('')
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [pendingDelete, setPendingDelete] = useState<string | null>(null)
  const [formKey, setFormKey] = useState(0)

  const visible = useMemo(() => questions.filter((question) => question.kind === tab), [questions, tab])

  function resetForm() {
    setEditingId(null)
    setAnswer('')
    setTitle('')
    setArtist('')
    setDecade('1980')
    setHints(['', '', ''])
    setFile(null)
    setExistingMediaId(null)
    setExistingFileName('')
    setError('')
    setFormKey((current) => current + 1)
  }

  function edit(question: Question) {
    setEditingId(question.id)
    setHints([question.hints[0] ?? '', question.hints[1] ?? '', question.hints[2] ?? ''])
    setExistingMediaId(question.mediaId)
    setExistingFileName(question.fileName)
    setFile(null)
    setError('')
    if (question.kind === 'song') {
      setTitle(question.title)
      setArtist(question.artist)
      setDecade(question.decade)
      setAnswer('')
    } else {
      setAnswer(question.answer)
      setTitle('')
      setArtist('')
    }
  }

  async function onSave() {
    setError('')
    if (!file && !existingMediaId) {
      setError(tab === 'song' ? '請選擇歌曲檔案。' : '請選擇相片。')
      return
    }
    if (tab === 'song') {
      if (!title.trim() || !artist.trim()) {
        setError('請填歌名和歌手。')
        return
      }
    } else if (!answer.trim()) {
      setError(tab === 'tvb' ? '請填劇名。' : '請填地名。')
      return
    }

    const mediaId = existingMediaId ?? crypto.randomUUID()
    const fileName = file?.name ?? existingFileName
    const shared = {
      id: editingId ?? crypto.randomUUID(),
      hints: cleanHints(hints),
      mediaId,
      fileName,
    }
    const question: Question =
      tab === 'song'
        ? { ...shared, kind: 'song', decade, title: title.trim(), artist: artist.trim() }
        : { ...shared, kind: tab, answer: answer.trim() }

    setSaving(true)
    try {
      await saveQuestion(question, file)
      resetForm()
    } catch {
      setError('儲存失敗。請再試一次，或換一張較小的檔案。')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="page">
      <div className="choice-row" style={{ marginBottom: '1.5rem' }}>
        <Button variant="ghost" onClick={onBack}>
          返回主頁
        </Button>
      </div>
      <header className="hero">
        <h1>題庫</h1>
        <p className="lede">匯入你們自己有權使用的相片和歌曲。每題最多三個提示。</p>
      </header>
      <div className="library-tabs" role="tablist">
        {TABS.map((item) => (
          <Button
            key={item.id}
            variant={tab === item.id ? 'secondary' : 'ghost'}
            onClick={() => {
              setTab(item.id)
              resetForm()
            }}
          >
            {item.label}
          </Button>
        ))}
      </div>
      <div className="library-layout" style={{ marginTop: '1.5rem' }}>
        <form
          className="panel stack"
          onSubmit={(event) => {
            event.preventDefault()
            void onSave()
          }}
        >
          <h2 className="section-title">{editingId ? '修改題目' : '加入題目'}</h2>
          {tab === 'song' ? (
            <>
              <Field label="年代">
                <select value={decade} onChange={(event) => setDecade(event.target.value as Decade)}>
                  {DECADES.map((item) => (
                    <option key={item} value={item}>
                      {DECADE_LABEL[item]}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="歌名">
                <input value={title} onChange={(event) => setTitle(event.target.value)} />
              </Field>
              <Field label="歌手">
                <input value={artist} onChange={(event) => setArtist(event.target.value)} />
              </Field>
              <Field label="歌曲檔案">
                <input
                  key={`audio-${formKey}`}
                  type="file"
                  accept="audio/*"
                  onChange={(event) => setFile(event.target.files?.[0] ?? null)}
                />
              </Field>
            </>
          ) : (
            <>
              <Field label={tab === 'tvb' ? '劇名' : '地名'}>
                <input value={answer} onChange={(event) => setAnswer(event.target.value)} />
              </Field>
              <Field label="相片">
                <input
                  key={`image-${formKey}`}
                  type="file"
                  accept="image/*"
                  onChange={(event) => setFile(event.target.files?.[0] ?? null)}
                />
              </Field>
            </>
          )}
          {existingFileName ? <p className="meta">目前檔案：{existingFileName}</p> : null}
          {hints.map((hint, index) => (
            <Field key={index} label={`提示 ${index + 1}（可留空）`}>
              <input
                value={hint}
                onChange={(event) =>
                  setHints((current) => current.map((item, hintIndex) => (hintIndex === index ? event.target.value : item)))
                }
              />
            </Field>
          ))}
          {error ? <p className="error">{error}</p> : null}
          <div className="split">
            <Button type="submit" disabled={saving}>
              {saving ? '儲存中' : '儲存題目'}
            </Button>
            {editingId ? (
              <Button variant="ghost" onClick={resetForm}>
                取消修改
              </Button>
            ) : null}
          </div>
        </form>
        <div className="stack">
          {visible.length === 0 ? <p className="panel">這一欄還沒有題目。</p> : null}
          <div className="question-list">
            {visible.map((question) => (
              <article key={question.id} className="question-card">
                {question.kind === 'song' ? (
                  <div className="thumb">
                    <span>歌曲</span>
                  </div>
                ) : (
                  <MediaThumb id={question.mediaId} alt="" />
                )}
                <div className="stack">
                  <div>
                    <h3>{questionLabel(question)}</h3>
                    <p className="meta">{question.fileName}</p>
                  </div>
                  <div className="choice-row">
                    <Button variant="ghost" onClick={() => edit(question)}>
                      修改
                    </Button>
                    {pendingDelete === question.id ? (
                      <Button
                        variant="danger"
                        onClick={() => {
                          void deleteQuestion(question.id)
                          if (editingId === question.id) resetForm()
                          setPendingDelete(null)
                        }}
                      >
                        確定刪除
                      </Button>
                    ) : (
                      <Button variant="ghost" onClick={() => setPendingDelete(question.id)}>
                        刪除
                      </Button>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function questionLabel(question: Question) {
  if (question.kind === 'song') return `${question.title} · ${question.artist}`
  return question.answer
}
