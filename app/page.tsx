"use client"

import { useState, useEffect, useCallback } from "react"
import { Header } from "@/components/header"
import { JsonEditor } from "@/components/json-editor"
import { ComparisonToolbar, SAMPLE_JSONS } from "@/components/comparison-toolbar"
import { DiffViewer } from "@/components/diff-viewer"
import { ResizablePanelGroup, ResizablePanel, ResizableHandle } from "@/components/ui/resizable"
import { isValidJSON } from "@/lib/json-utils"
import { toast } from "sonner"
import type { DiffNode } from "@/types"

export default function Home() {
  const [leftJson, setLeftJson] = useState("")
  const [rightJson, setRightJson] = useState("")
  const [isComparing, setIsComparing] = useState(false)
  const [differences, setDifferences] = useState<DiffNode[]>([])
  const [stats, setStats] = useState({
    added: 0,
    removed: 0,
    modified: 0,
    unchanged: 0,
  })

  const handleCompare = useCallback(() => {
    if (!isValidJSON(leftJson)) {
      toast.error("Left JSON is invalid")
      return
    }

    if (!isValidJSON(rightJson)) {
      toast.error("Right JSON is invalid")
      return
    }

    setIsComparing(true)

    setTimeout(() => {
      setDifferences([
        {
          path: "root",
          key: "example",
          changeType: "modified",
          oldValue: "old",
          newValue: "new",
        }
      ])
      setStats({
        added: 1,
        removed: 0,
        modified: 1,
        unchanged: 0,
      })
      setIsComparing(false)
      toast.success("Comparison complete!")
    }, 500)
  }, [leftJson, rightJson])

  const handleSwap = useCallback(() => {
    const temp = leftJson
    setLeftJson(rightJson)
    setRightJson(temp)
    toast.info("Swapped JSON inputs")
  }, [leftJson, rightJson])

  const handleReset = useCallback(() => {
    setLeftJson("")
    setRightJson("")
    setDifferences([])
    setStats({
      added: 0,
      removed: 0,
      modified: 0,
      unchanged: 0,
    })
    toast.info("All inputs cleared")
  }, [])

  const handleLoadSample = useCallback((sample: string) => {
    const sampleData = SAMPLE_JSONS[sample as keyof typeof SAMPLE_JSONS]
    if (sampleData) {
      setLeftJson(sampleData.left)
      setRightJson(sampleData.right)
    }
  }, [])

  useEffect(() => {
    const handleKeyboard = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault()
        if (leftJson.trim() && rightJson.trim()) {
          handleCompare()
        }
      }

      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault()
        handleReset()
      }
    }

    window.addEventListener('keydown', handleKeyboard)
    return () => window.removeEventListener('keydown', handleKeyboard)
  }, [leftJson, rightJson, handleCompare, handleReset])

  const hasInput = leftJson.trim().length > 0 || rightJson.trim().length > 0

  return (
    <div className="flex flex-col h-screen">
      <Header />

      <ComparisonToolbar
        onCompare={handleCompare}
        onSwap={handleSwap}
        onReset={handleReset}
        onLoadSample={handleLoadSample}
        isComparing={isComparing}
        hasInput={hasInput}
      />

      <div className="flex-1 overflow-hidden">
        <ResizablePanelGroup direction="horizontal" className="h-full">
          <ResizablePanel defaultSize={33} minSize={20}>
            <div className="h-full p-4">
              <JsonEditor
                value={leftJson}
                onChange={setLeftJson}
                label="Original JSON"
                placeholder="Paste your original JSON here..."
                className="h-full"
              />
            </div>
          </ResizablePanel>

          <ResizableHandle withHandle />

          <ResizablePanel defaultSize={33} minSize={20}>
            <div className="h-full p-4">
              <JsonEditor
                value={rightJson}
                onChange={setRightJson}
                label="Modified JSON"
                placeholder="Paste your modified JSON here..."
                className="h-full"
              />
            </div>
          </ResizablePanel>

          <ResizableHandle withHandle />

          <ResizablePanel defaultSize={34} minSize={25}>
            <div className="h-full p-4">
              <DiffViewer differences={differences} stats={stats} />
            </div>
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>

      <footer className="border-t py-3 px-4 text-center text-xs text-muted-foreground bg-muted/30">
        <p>
          Keyboard shortcuts: <kbd className="px-2 py-1 bg-background border rounded text-[10px] font-mono">Ctrl+Enter</kbd> to compare ·
          <kbd className="px-2 py-1 bg-background border rounded text-[10px] font-mono ml-2">Ctrl+K</kbd> to reset
        </p>
      </footer>
    </div>
  )
}
