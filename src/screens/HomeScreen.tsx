import { Button } from '../components/Button'
import { LobbyMark } from '../components/LobbyMark'
import type { PictureKind } from '../types'

const GAMES: { kind: PictureKind | 'music'; title: string; copy: string; art: string }[] = [
  {
    kind: 'tvb',
    title: '猜 TVB 劇集',
    copy: '看封面或場面，在時限內猜劇名。',
    art: `${import.meta.env.BASE_URL}illustrations/tvb.png`,
  },
  {
    kind: 'hongkong',
    title: '猜舊時香港',
    copy: '看舊相片，在時限內猜地方。',
    art: `${import.meta.env.BASE_URL}illustrations/hongkong.png`,
  },
  {
    kind: 'name',
    title: '猜我的名字',
    copy: '看物品或食物圖片，在時限內猜名字。',
    art: `${import.meta.env.BASE_URL}illustrations/name.png`,
  },
  {
    kind: 'music',
    title: '猜音樂',
    copy: '各隊選一個年代，主持人用 Spotify 播放歌單。',
    art: `${import.meta.env.BASE_URL}illustrations/music.png`,
  },
]

export type HomeGame = PictureKind | 'music'

export function HomeScreen({ onPlay }: { onPlay: (kind: HomeGame) => void }) {
  return (
    <div className="page">
      <header className="lobby-intro">
        <LobbyMark />
        <img className="lobby-wordmark" src={`${import.meta.env.BASE_URL}illustrations/wordmark.svg`} alt="GOO GOO HA!" />
        <p>專為屋企人同老友記準備嘅港式懷舊猜謎遊戲，一齊玩吓邊個記性最好</p>
      </header>

      <div className="game-grid">
        {GAMES.map((game) => {
          return (
            <article key={game.kind} className="game-card">
              <img className="game-card-art" src={game.art} alt="" />
              <header>
                <h2>{game.title}</h2>
                <p>{game.copy}</p>
              </header>
              <div className="card-actions">
                <Button onClick={() => onPlay(game.kind)}>開始</Button>
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}
