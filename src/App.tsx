import { useEffect, useState } from 'react'
import { GameStateProvider, useGameState } from './state'
import { HomeScreen } from './screens/HomeScreen'
import { LibraryScreen } from './screens/LibraryScreen'
import { PicturePlayScreen } from './screens/PicturePlayScreen'
import { MusicPlayScreen } from './screens/MusicPlayScreen'
import { ResultScreen } from './screens/ResultScreen'
import { TeamSettingsScreen } from './screens/TeamSettingsScreen'
import { IconFullscreen, IconSettings } from './components/TopBarIcons'
import { GAME_TITLE, type PictureKind } from './types'
import './styles/global.css'

type Screen =
  | { name: 'home' }
  | { name: 'teams' }
  | {
      name: 'library'
      tab: PictureKind
      returnTo?: { name: 'picture'; kind: PictureKind }
    }
  | { name: 'picture'; kind: PictureKind }
  | { name: 'music' }
  | {
      name: 'results'
      title: string
      scores: number[]
      total: number
      again: PictureKind | 'music'
      exhausted: boolean
    }

export default function App() {
  return (
    <GameStateProvider>
      <Shell />
    </GameStateProvider>
  )
}

function Shell() {
  const [screen, setScreen] = useState<Screen>({ name: 'home' })
  const [fullscreen, setFullscreen] = useState(Boolean(document.fullscreenElement))
  const { settings, resetSeen } = useGameState()
  const names = settings.teamNames.slice(0, settings.teamCount)
  const inPlay = screen.name === 'picture' || screen.name === 'music'
  const showHeaderTools = !inPlay

  function finish(kind: PictureKind | 'music', scores: number[], total: number, exhausted = false) {
    setScreen({
      name: 'results',
      title: kind === 'music' ? '猜音樂' : GAME_TITLE[kind],
      scores,
      total,
      again: kind,
      exhausted,
    })
  }

  useEffect(() => {
    function syncFullscreen() {
      setFullscreen(Boolean(document.fullscreenElement))
    }
    document.addEventListener('fullscreenchange', syncFullscreen)
    return () => document.removeEventListener('fullscreenchange', syncFullscreen)
  }, [])

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      void document.documentElement.requestFullscreen().then(() => setFullscreen(true)).catch(() => setFullscreen(false))
      return
    }
    void document.exitFullscreen().then(() => setFullscreen(false)).catch(() => setFullscreen(Boolean(document.fullscreenElement)))
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <button
          type="button"
          className="brand"
          onClick={() => {
            if (inPlay) return
            setScreen({ name: 'home' })
          }}
        >
          <span className="brand-name">家庭遊戲</span>
          <span className="brand-note">舊時香港 · TVB · 猜名字 · 猜音樂</span>
        </button>
        {showHeaderTools ? (
          <div className="topbar-end">
            <button
              type="button"
              className={`btn icon-btn ghost${screen.name === 'teams' ? ' selected' : ''}`}
              aria-label="隊伍設定"
              aria-current={screen.name === 'teams' ? 'page' : undefined}
              onClick={() => setScreen({ name: 'teams' })}
            >
              <IconSettings />
            </button>
            <button type="button" className="btn icon-btn ghost" aria-label={fullscreen ? '結束全螢幕' : '全螢幕'} onClick={toggleFullscreen}>
              <IconFullscreen exit={fullscreen} />
            </button>
          </div>
        ) : null}
      </header>
      {screen.name === 'home' ? (
        <HomeScreen onPlay={(kind) => setScreen(kind === 'music' ? { name: 'music' } : { name: 'picture', kind })} />
      ) : null}
      {screen.name === 'teams' ? <TeamSettingsScreen onBack={() => setScreen({ name: 'home' })} /> : null}
      {screen.name === 'library' ? (
        <LibraryScreen
          initialTab={screen.tab}
          onBack={() => setScreen(screen.returnTo ?? { name: 'home' })}
          backLabel={screen.returnTo ? '返回遊戲設定' : '返回主頁'}
        />
      ) : null}
      {screen.name === 'picture' ? (
        <PicturePlayScreen
          kind={screen.kind}
          onHome={() => setScreen({ name: 'home' })}
          onLibrary={() =>
            setScreen({ name: 'library', tab: screen.kind, returnTo: { name: 'picture', kind: screen.kind } })
          }
          onFinish={(scores, total, exhausted) => finish(screen.kind, scores, total, exhausted)}
        />
      ) : null}
      {screen.name === 'music' ? (
        <MusicPlayScreen onHome={() => setScreen({ name: 'home' })} onFinish={(scores, total) => finish('music', scores, total)} />
      ) : null}
      {screen.name === 'results' ? (
        <ResultScreen
          title={screen.title}
          names={names}
          scores={screen.scores}
          total={screen.total}
          exhausted={screen.exhausted}
          onHome={() => setScreen({ name: 'home' })}
          onAgain={() => {
            if (screen.again === 'music') {
              setScreen({ name: 'music' })
              return
            }
            if (screen.exhausted) resetSeen(screen.again)
            setScreen({ name: 'picture', kind: screen.again })
          }}
        />
      ) : null}
    </div>
  )
}