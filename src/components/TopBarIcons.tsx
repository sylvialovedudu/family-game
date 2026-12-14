export function MaterialIcon({ name }: { name: string }) {
  return (
    <span className="material-symbols-outlined" aria-hidden>
      {name}
    </span>
  )
}

export function IconSettings() {
  return <MaterialIcon name="settings" />
}

export function IconFullscreen({ exit = false }: { exit?: boolean }) {
  return <MaterialIcon name={exit ? 'fullscreen_exit' : 'fullscreen'} />
}
