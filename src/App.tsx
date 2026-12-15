import { useEffect, useState } from 'react'
import { GameStateProvider, useGameState } from './state'
import { HomeScreen } from './screens/HomeScreen'
import { LibraryScreen } from './screens/LibraryScreen'
import { PicturePlayScreen } from './screens/PicturePlayScreen'
import { MusicPlayScreen } from './screens/MusicPlayScreen'
import { ResultScreen } from './screens/ResultScreen'
import { TeamSettingsScreen } from './screens/TeamSettingsScreen'
import { IconFullscreen, IconSettings } from './components/TopBarIcons'
import { ScreenStage } from './components/ScreenStage'
import { GAME_TITLE, type PictureKind } from './types'
import './styles/global.css'

function screenKey(screen: Screen): string {
  switch (screen.name) {
    case 'home':
    case 'teams':
    case 'music':
      return screen.name
    case 'picture':
      return `picture-${screen.kind}`
    case 'library':
      return `library-${screen.tab}-${screen.returnTo?.kind ?? 'home'}`
    case 'results':
      return `results-${screen.again}-${screen.exhausted}`
  }
}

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
      {showHeaderTools ? (
        <header className="topbar">
          <div className="topbar-end">
            <button
              type="button"
              className={`btn icon-btn${screen.name === 'teams' ? ' selected' : ''}`}
              aria-label="隊伍設定"
              aria-current={screen.name === 'teams' ? 'page' : undefined}
              onClick={() => setScreen({ name: 'teams' })}
            >
              <IconSettings />
            </button>
            <button type="button" className="btn icon-btn" aria-label={fullscreen ? '結束全螢幕' : '全螢幕'} onClick={toggleFullscreen}>
              <IconFullscreen exit={fullscreen} />
            </button>
          </div>
        </header>
      ) : null}
      <ScreenStage screenKey={screenKey(screen)} value={screen}>
        {(current) => (
          <>
            {current.name === 'home' ? (
              <HomeScreen onPlay={(kind) => setScreen(kind === 'music' ? { name: 'music' } : { name: 'picture', kind })} />
            ) : null}
            {current.name === 'teams' ? <TeamSettingsScreen onBack={() => setScreen({ name: 'home' })} /> : null}
            {current.name === 'library' ? (
              <LibraryScreen
                initialTab={current.tab}
                onBack={() => setScreen(current.returnTo ?? { name: 'home' })}
                backLabel={current.returnTo ? '返回遊戲設定' : '返回主頁'}
              />
            ) : null}
            {current.name === 'picture' ? (
              <PicturePlayScreen
                kind={current.kind}
                onHome={() => setScreen({ name: 'home' })}
                onLibrary={() =>
                  setScreen({ name: 'library', tab: current.kind, returnTo: { name: 'picture', kind: current.kind } })
                }
                onFinish={(scores, total, exhausted) => finish(current.kind, scores, total, exhausted)}
              />
            ) : null}
            {current.name === 'music' ? (
              <MusicPlayScreen onHome={() => setScreen({ name: 'home' })} onFinish={(scores, total) => finish('music', scores, total)} />
            ) : null}
            {current.name === 'results' ? (
              <ResultScreen
                title={current.title}
                names={names}
                scores={current.scores}
                total={current.total}
                exhausted={current.exhausted}
                onHome={() => setScreen({ name: 'home' })}
                onAgain={() => {
                  if (current.again === 'music') {
                    setScreen({ name: 'music' })
                    return
                  }
                  if (current.exhausted) resetSeen(current.again)
                  setScreen({ name: 'picture', kind: current.again })
                }}
              />
            ) : null}
          </>
        )}
      </ScreenStage>
    </div>
  )
}