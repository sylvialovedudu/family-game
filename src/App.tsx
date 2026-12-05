import { useState } from 'react'
import { GameStateProvider, useGameState } from './state'
import { HomeScreen } from './screens/HomeScreen'
import { LibraryScreen } from './screens/LibraryScreen'
import { PicturePlayScreen } from './screens/PicturePlayScreen'
import { ResultScreen } from './screens/ResultScreen'
import { SongPlayScreen } from './screens/SongPlayScreen'
import type { PictureKind } from './types'
import './styles/global.css'

type Screen =
  | { name: 'home' }
  | { name: 'library'; tab: PictureKind | 'song' }
  | { name: 'picture'; kind: PictureKind }
  | { name: 'song' }
  | { name: 'results'; title: string; scores: number[]; total: number; again: PictureKind | 'song' }

export default function App() {
  return (
    <GameStateProvider>
      <Shell />
    </GameStateProvider>
  )
}

function Shell() {
  const [screen, setScreen] = useState<Screen>({ name: 'home' })
  const { settings } = useGameState()
  const names = settings.teamNames.slice(0, settings.teamCount)

  function finish(title: string, again: PictureKind | 'song', scores: number[], total: number) {
    setScreen({ name: 'results', title, scores, total, again })
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <button
          type="button"
          className="brand"
          onClick={() => {
            if (screen.name === 'picture' || screen.name === 'song') return
            setScreen({ name: 'home' })
          }}
        >
          <span className="seal">戲</span>
          <span>
            <span className="brand-name">家庭遊戲</span>
            <span className="brand-note">舊時香港 · TVB · 歌曲</span>
          </span>
        </button>
        <button
          type="button"
          className="btn ghost"
          onClick={() => {
            if (!document.fullscreenElement) void document.documentElement.requestFullscreen()
            else void document.exitFullscreen()
          }}
        >
          全螢幕
        </button>
      </header>
      {screen.name === 'home' ? (
        <HomeScreen
          onPlay={(kind) => setScreen(kind === 'song' ? { name: 'song' } : { name: 'picture', kind })}
          onLibrary={(tab) => setScreen({ name: 'library', tab })}
        />
      ) : null}
      {screen.name === 'library' ? (
        <LibraryScreen initialTab={screen.tab} onBack={() => setScreen({ name: 'home' })} />
      ) : null}
      {screen.name === 'picture' ? (
        <PicturePlayScreen
          kind={screen.kind}
          onHome={() => setScreen({ name: 'home' })}
          onFinish={(scores, total) => finish(screen.kind === 'tvb' ? '猜 TVB 劇集' : '猜舊時香港', screen.kind, scores, total)}
        />
      ) : null}
      {screen.name === 'song' ? (
        <SongPlayScreen onHome={() => setScreen({ name: 'home' })} onFinish={(scores, total) => finish('猜歌曲', 'song', scores, total)} />
      ) : null}
      {screen.name === 'results' ? (
        <ResultScreen
          title={screen.title}
          names={names}
          scores={screen.scores}
          total={screen.total}
          onHome={() => setScreen({ name: 'home' })}
          onAgain={() =>
            setScreen(screen.again === 'song' ? { name: 'song' } : { name: 'picture', kind: screen.again })
          }
        />
      ) : null}
    </div>
  )
}
