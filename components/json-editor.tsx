"use client"

import { useState, useEffect } from "react"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { X, FileJson, Wand2 } from "lucide-react"
import { formatJSON, validateJSON } from "@/lib/json-utils"
import { toast } from "sonner"
import { cn } from "@/lib/utils"

interface JsonEditorProps {
  value: string
  onChange: (value: string) => void
  label: string
  placeholder?: string
  className?: string
}

export function JsonEditor({
  value,
  onChange,
  label,
  placeholder = "Paste or type JSON here...",
  className,
}: JsonEditorProps) {
  const [error, setError] = useState<string>()
  const [lineCount, setLineCount] = useState(1)

  useEffect(() => {
    const lines = value.split('\n').length
    setLineCount(lines)

    if (value.trim()) {
      const validation = validateJSON(value)
      setError(validation.error)
    } else {
      setError(undefined)
    }
  }, [value])

  const handleFormat = () => {
    try {
      const formatted = formatJSON(value)
      onChange(formatted)
      setError(undefined)
      toast.success("JSON formatted successfully")
    } catch (err) {
      toast.error("Cannot format invalid JSON")
    }
  }

  const handleClear = () => {
    onChange("")
    setError(undefined)
    toast.info("Input cleared")
  }

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        const content = e.target?.result as string
        onChange(content)
        toast.success("File loaded successfully")
      }
      reader.readAsText(file)
    }
  }

  return (
    <Card className={cn("flex flex-col h-full", className)}>
      <CardHeader className="pb-3 space-y-0">
        <div className="flex items-center justify-between">
          <Label className="text-sm font-semibold">{label}</Label>
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7"
              onClick={handleFormat}
              disabled={!value.trim()}
              title="Format JSON (Ctrl+Shift+F)"
            >
              <Wand2 className="h-3.5 w-3.5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7"
              onClick={() => document.getElementById(`file-${label}`)?.click()}
              title="Upload JSON file"
            >
              <FileJson className="h-3.5 w-3.5" />
            </Button>
            <input
              id={`file-${label}`}
              type="file"
              accept=".json"
              className="hidden"
              onChange={handleFileUpload}
            />
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7"
              onClick={handleClear}
              disabled={!value.trim()}
              title="Clear input"
            >
              <X className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex-1 p-0 relative">
        <div className="absolute inset-0 flex">
          <div className="w-12 bg-muted/50 border-r flex flex-col items-center pt-3 text-xs text-muted-foreground font-mono select-none">
            {Array.from({ length: lineCount }, (_, i) => (
              <div key={i} className="h-6 leading-6">
                {i + 1}
              </div>
            ))}
          </div>
          <div className="flex-1 relative">
            <Textarea
              value={value}
              onChange={(e) => onChange(e.target.value)}
              placeholder={placeholder}
              className={cn(
                "h-full resize-none border-0 rounded-none font-mono text-sm leading-6 focus-visible:ring-0 focus-visible:ring-offset-0",
                error && "text-destructive"
              )}
              style={{ paddingTop: '0.75rem' }}
            />
          </div>
        </div>
        {error && (
          <div className="absolute bottom-0 left-0 right-0 bg-destructive/10 border-t border-destructive/20 px-4 py-2">
            <p className="text-xs text-destructive font-medium">{error}</p>
          </div>
        )}
      </CardContent>
      <div className="px-4 py-2 border-t bg-muted/30">
        <p className="text-xs text-muted-foreground">
          {value.length} characters · {lineCount} lines
        </p>
      </div>
    </Card>
  )
}
