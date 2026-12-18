import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/editor')({ component: Editor })

function Editor() {
  return (
    <main>
      <h1>編輯器</h1>
      <p>即將推出。</p>
    </main>
  )
}
