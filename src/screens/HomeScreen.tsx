import { Button } from '../components/Button'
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
    copy: '看物品或食物圖片，在時限內猜名字。沒有提示。',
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
      <header className="hero hero-compact">
        <h1>今晚玩什麼？</h1>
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
      <p className="quiet">相片題已內建題庫，可在遊戲設定頁修改。猜音樂不儲存歌，請用 Spotify 播放。</p>
    </div>
  )
}
