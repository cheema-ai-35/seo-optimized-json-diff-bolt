"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { ChevronRight, ChevronDown, Plus, Minus, Edit, Check } from "lucide-react"
import { cn } from "@/lib/utils"
import type { DiffNode, ChangeType } from "@/types"

interface DiffViewerProps {
  differences: DiffNode[]
  stats: {
    added: number
    removed: number
    modified: number
    unchanged: number
  }
}

const CHANGE_CONFIG: Record<ChangeType, {
  label: string
  icon: React.ReactNode
  badgeClass: string
  bgClass: string
  borderClass: string
}> = {
  added: {
    label: "Added",
    icon: <Plus className="h-3 w-3" />,
    badgeClass: "bg-diff-added-bg text-diff-added border-diff-added-border",
    bgClass: "bg-diff-added-bg",
    borderClass: "border-l-diff-added",
  },
  removed: {
    label: "Removed",
    icon: <Minus className="h-3 w-3" />,
    badgeClass: "bg-diff-removed-bg text-diff-removed border-diff-removed-border",
    bgClass: "bg-diff-removed-bg",
    borderClass: "border-l-diff-removed",
  },
  modified: {
    label: "Modified",
    icon: <Edit className="h-3 w-3" />,
    badgeClass: "bg-diff-modified-bg text-diff-modified border-diff-modified-border",
    bgClass: "bg-diff-modified-bg",
    borderClass: "border-l-diff-modified",
  },
  unchanged: {
    label: "Unchanged",
    icon: <Check className="h-3 w-3" />,
    badgeClass: "bg-diff-unchanged-bg text-diff-unchanged border-diff-unchanged-border",
    bgClass: "bg-diff-unchanged-bg",
    borderClass: "border-l-diff-unchanged",
  },
}

function DiffTreeNode({ node, depth = 0 }: { node: DiffNode; depth?: number }) {
  const [isExpanded, setIsExpanded] = useState(true)
  const hasChildren = node.children && node.children.length > 0
  const config = CHANGE_CONFIG[node.changeType]

  return (
    <div className="select-none">
      <div
        className={cn(
          "flex items-start gap-2 px-3 py-2 border-l-4 hover:bg-accent/50 transition-colors",
          config.bgClass,
          config.borderClass
        )}
        style={{ paddingLeft: `${depth * 1.5 + 0.75}rem` }}
      >
        {hasChildren && (
          <Button
            variant="ghost"
            size="icon"
            className="h-5 w-5 shrink-0 mt-0.5"
            onClick={() => setIsExpanded(!isExpanded)}
          >
            {isExpanded ? (
              <ChevronDown className="h-3 w-3" />
            ) : (
              <ChevronRight className="h-3 w-3" />
            )}
          </Button>
        )}
        {!hasChildren && <div className="w-5 shrink-0" />}

        <div className="flex-1 min-w-0 space-y-1">
          <div className="flex items-center gap-2 flex-wrap">
            <code className="text-sm font-semibold">{node.key}</code>
            <Badge variant="outline" className={cn("gap-1", config.badgeClass)}>
              {config.icon}
              {config.label}
            </Badge>
          </div>

          {node.path && (
            <div className="text-xs text-muted-foreground font-mono">
              {node.path}
            </div>
          )}

          {node.changeType === 'modified' && (
            <div className="space-y-1">
              <div className="flex items-start gap-2">
                <span className="text-xs text-diff-removed shrink-0">Old:</span>
                <code className="text-xs text-diff-removed break-all">
                  {JSON.stringify(node.oldValue)}
                </code>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-xs text-diff-added shrink-0">New:</span>
                <code className="text-xs text-diff-added break-all">
                  {JSON.stringify(node.newValue)}
                </code>
              </div>
            </div>
          )}

          {node.changeType === 'added' && node.newValue !== undefined && (
            <div className="flex items-start gap-2">
              <span className="text-xs text-diff-added shrink-0">Value:</span>
              <code className="text-xs break-all">
                {JSON.stringify(node.newValue)}
              </code>
            </div>
          )}

          {node.changeType === 'removed' && node.oldValue !== undefined && (
            <div className="flex items-start gap-2">
              <span className="text-xs text-diff-removed shrink-0">Value:</span>
              <code className="text-xs break-all">
                {JSON.stringify(node.oldValue)}
              </code>
            </div>
          )}
        </div>
      </div>

      {hasChildren && isExpanded && (
        <div>
          {node.children!.map((child, index) => (
            <DiffTreeNode key={`${child.path}-${index}`} node={child} depth={depth + 1} />
          ))}
        </div>
      )}
    </div>
  )
}

export function DiffViewer({ differences, stats }: DiffViewerProps) {
  if (differences.length === 0) {
    return (
      <Card className="h-full">
        <CardContent className="flex items-center justify-center h-full">
          <div className="text-center space-y-2">
            <p className="text-muted-foreground">
              No comparison results yet
            </p>
            <p className="text-sm text-muted-foreground">
              Add JSON content and click Compare to see differences
            </p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="h-full flex flex-col">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">Comparison Results</CardTitle>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className={CHANGE_CONFIG.added.badgeClass}>
              <Plus className="h-3 w-3 mr-1" />
              {stats.added}
            </Badge>
            <Badge variant="outline" className={CHANGE_CONFIG.removed.badgeClass}>
              <Minus className="h-3 w-3 mr-1" />
              {stats.removed}
            </Badge>
            <Badge variant="outline" className={CHANGE_CONFIG.modified.badgeClass}>
              <Edit className="h-3 w-3 mr-1" />
              {stats.modified}
            </Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex-1 p-0">
        <ScrollArea className="h-full">
          <div className="space-y-0.5 p-4 pt-0">
            {differences.map((diff, index) => (
              <DiffTreeNode key={`${diff.path}-${index}`} node={diff} />
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}
