import { createFileRoute } from '@tanstack/react-router'
import {
  Group,
  Panel as ResizeablePanel,
  Separator,
} from 'react-resizable-panels'

export const Route = createFileRoute('/')({ component: App })

function App() {
  return (
    <div className="flex h-svh w-full">
      <div className="flex bg-amber-700 w-full h-full max-w-20" />

      <Group id="main-layout">
        <ResizeablePanel
          collapsible
          collapsedSize={52}
          defaultSize={640}
          minSize={260}
          maxSize={640}
        >
          <div className="flex w-full h-full bg-amber-300" />
        </ResizeablePanel>

        <Separator />
        <ResizeablePanel>
          <div className="flex w-full h-full bg-blue-500" />
        </ResizeablePanel>
      </Group>
    </div>
  )
}
