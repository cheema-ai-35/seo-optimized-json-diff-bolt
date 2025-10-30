"use client"

import { Button } from "@/components/ui/button"
import { ArrowLeftRight, Play, RotateCcw, FileDown } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { toast } from "sonner"

interface ComparisonToolbarProps {
  onCompare: () => void
  onSwap: () => void
  onReset: () => void
  onLoadSample: (sample: string) => void
  isComparing: boolean
  hasInput: boolean
}

const SAMPLE_JSONS = {
  simple: {
    left: JSON.stringify({ name: "John", age: 30, city: "New York" }, null, 2),
    right: JSON.stringify({ name: "John", age: 31, city: "Boston", country: "USA" }, null, 2),
  },
  nested: {
    left: JSON.stringify({
      user: {
        id: 1,
        profile: {
          name: "Alice",
          settings: {
            theme: "dark",
            notifications: true
          }
        }
      }
    }, null, 2),
    right: JSON.stringify({
      user: {
        id: 1,
        profile: {
          name: "Alice Smith",
          settings: {
            theme: "light",
            notifications: true,
            language: "en"
          }
        }
      }
    }, null, 2),
  },
  array: {
    left: JSON.stringify({
      products: [
        { id: 1, name: "Laptop", price: 999 },
        { id: 2, name: "Mouse", price: 25 }
      ],
      total: 1024
    }, null, 2),
    right: JSON.stringify({
      products: [
        { id: 1, name: "Laptop", price: 899 },
        { id: 3, name: "Keyboard", price: 75 }
      ],
      total: 974
    }, null, 2),
  }
}

export function ComparisonToolbar({
  onCompare,
  onSwap,
  onReset,
  onLoadSample,
  isComparing,
  hasInput,
}: ComparisonToolbarProps) {
  const handleLoadSample = (key: keyof typeof SAMPLE_JSONS) => {
    onLoadSample(key)
    toast.success(`Loaded ${key} example`)
  }

  return (
    <div className="flex items-center justify-center gap-2 p-4 border-b bg-muted/30">
      <Button
        onClick={onCompare}
        disabled={!hasInput || isComparing}
        size="lg"
        className="gap-2"
      >
        <Play className="h-4 w-4" />
        Compare
      </Button>

      <Button
        variant="outline"
        onClick={onSwap}
        disabled={!hasInput}
        size="lg"
        className="gap-2"
        title="Swap left and right JSON"
      >
        <ArrowLeftRight className="h-4 w-4" />
        Swap
      </Button>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="lg" className="gap-2">
            <FileDown className="h-4 w-4" />
            Load Sample
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="center">
          <DropdownMenuItem onClick={() => handleLoadSample('simple')}>
            Simple Object
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => handleLoadSample('nested')}>
            Nested Object
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => handleLoadSample('array')}>
            Arrays
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <Button
        variant="outline"
        onClick={onReset}
        disabled={!hasInput}
        size="lg"
        className="gap-2"
        title="Reset all inputs"
      >
        <RotateCcw className="h-4 w-4" />
        Reset
      </Button>
    </div>
  )
}

export { SAMPLE_JSONS }
