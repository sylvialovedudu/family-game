import { useMemo, useState } from 'react'
import { BackHomeButton, Button } from '../components/Button'
import { MediaThumb } from '../components/QuestionPicker'
import { Field } from '../components/Scoreboard'
import { useGameState } from '../state'
import { cleanHints, type PictureKind, type Question } from '../types'

type LibraryTab = PictureKind

const TABS: { id: LibraryTab; label: string }[] = [
  { id: 'tvb', label: 'TVB 劇集' },
  { id: 'hongkong', label: '舊時香港' },
  { id: 'name', label: '猜名字' },
]

const ANSWER_LABEL: Record<PictureKind, string> = {
  tvb: '劇名',
  hongkong: '地名',
  name: '名字',
}

export function LibraryScreen({
  initialTab,
  onBack,
  backLabel = '返回主頁',
}: {
  initialTab: LibraryTab
  onBack: () => void
  backLabel?: string
}) {
  const { questions, saveQuestion, deleteQuestion } = useGameState()
  const [tab, setTab] = useState<LibraryTab>(initialTab)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [answer, setAnswer] = useState('')
  const [hint, setHint] = useState('')
  const [file, setFile] = useState<File | null>(null)
  const [existingMediaId, setExistingMediaId] = useState<string | null>(null)
  const [existingFileName, setExistingFileName] = useState('')
  const [existingPublicPath, setExistingPublicPath] = useState<string | undefined>()
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [pendingDelete, setPendingDelete] = useState<string | null>(null)
  const [formKey, setFormKey] = useState(0)

  const visible = useMemo(() => questions.filter((question) => question.kind === tab), [questions, tab])

  function resetForm() {
    setEditingId(null)
    setAnswer('')
    setHint('')
    setFile(null)
    setExistingMediaId(null)
    setExistingFileName('')
    setExistingPublicPath(undefined)
    setError('')
    setFormKey((current) => current + 1)
  }

  function edit(question: Question) {
    setEditingId(question.id)
    setAnswer(question.answer)
    setHint(question.hints[0] ?? '')
    setExistingMediaId(question.mediaId)
    setExistingFileName(question.fileName)
    setExistingPublicPath(question.publicPath)
    setFile(null)
    setError('')
  }

  async function onSave() {
    setError('')
    if (!file && !existingMediaId) {
      setError('請選擇相片。')
      return
    }
    if (!answer.trim()) {
      setError(`請填${ANSWER_LABEL[tab]}。`)
      return
    }

    const replacingMedia = Boolean(file)
    const mediaId = replacingMedia ? crypto.randomUUID() : (existingMediaId ?? crypto.randomUUID())
    const fileName = file?.name ?? existingFileName
    const question: Question = {
      id: editingId ?? crypto.randomUUID(),
      kind: tab,
      answer: answer.trim(),
      hints: tab === 'name' ? [] : cleanHints([hint]),
      mediaId,
      fileName,
      ...(replacingMedia ? {} : existingPublicPath ? { publicPath: existingPublicPath } : {}),
    }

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
        {backLabel === '返回主頁' ? <BackHomeButton onClick={onBack} /> : <Button variant="ghost" onClick={onBack}>{backLabel}</Button>}
      </div>
      <header className="hero">
        <h1>題庫</h1>
        <p className="lede">
          三個遊戲都已內建題目。也可修改或新增。「猜我的名字」沒有提示。
        </p>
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
          <Field label={ANSWER_LABEL[tab]}>
            <input value={answer} onChange={(event) => setAnswer(event.target.value)} />
          </Field>
          <Field label={tab === 'name' ? '物品或食物相片' : '相片'}>
            <input
              key={`image-${formKey}`}
              type="file"
              accept="image/*"
              onChange={(event) => setFile(event.target.files?.[0] ?? null)}
            />
          </Field>
          {existingFileName ? <p className="meta">目前檔案：{existingFileName}</p> : null}
          {tab !== 'name' ? (
            <Field label="提示（可留空）">
              <input value={hint} onChange={(event) => setHint(event.target.value)} />
            </Field>
          ) : (
            <p className="meta">這個遊戲沒有提示，只看相片猜名字。</p>
          )}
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
                <MediaThumb id={question.mediaId} alt="" publicPath={question.publicPath} />
                <div className="stack">
                  <div>
                    <h3>{question.answer}</h3>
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