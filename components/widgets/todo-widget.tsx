"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Plus, Trash2, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"

interface TodoWidgetProps {
  config: Record<string, unknown>
  onUpdateConfig: (config: Record<string, unknown>) => void
  showSettings: boolean
  onCloseSettings: () => void
  widgetId: string
}

interface Todo {
  id: string
  text: string
  completed: boolean
  createdAt: number
}

export function TodoWidget({ config, onUpdateConfig, showSettings, onCloseSettings, widgetId }: TodoWidgetProps) {
  const [todos, setTodos] = useState<Todo[]>([])
  const [newTodo, setNewTodo] = useState("")

  useEffect(() => {
    const savedTodos = localStorage.getItem(`todos_${widgetId}`)
    if (savedTodos) {
      setTodos(JSON.parse(savedTodos))
    }
  }, [widgetId])

  useEffect(() => {
    localStorage.setItem(`todos_${widgetId}`, JSON.stringify(todos))
  }, [todos, widgetId])

  const addTodo = () => {
    if (!newTodo.trim()) return

    const todo: Todo = {
      id: Date.now().toString(),
      text: newTodo.trim(),
      completed: false,
      createdAt: Date.now(),
    }

    setTodos((prev) => [todo, ...prev])
    setNewTodo("")
  }

  const toggleTodo = (id: string) => {
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)))
  }

  const deleteTodo = (id: string) => {
    setTodos((prev) => prev.filter((t) => t.id !== id))
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      addTodo()
    }
  }

  const completedCount = todos.filter((t) => t.completed).length
  const progress = todos.length > 0 ? (completedCount / todos.length) * 100 : 0

  if (showSettings) {
    return (
      <div className="text-center py-4">
        <p className="text-muted-foreground mb-4">Настройки для этого виджета не доступны</p>
        <Button variant="outline" onClick={onCloseSettings}>
          Закрыть
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <Input
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Новая задача..."
        />
        <Button onClick={addTodo} size="icon">
          <Plus className="h-4 w-4" />
        </Button>
      </div>

      {todos.length > 0 && (
        <div className="space-y-2">
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>Прогресс</span>
            <span>
              {completedCount}/{todos.length}
            </span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>
      )}

      <ScrollArea className="h-[180px]">
        <div className="space-y-2">
          {todos.length === 0 ? (
            <p className="text-center text-muted-foreground py-4">Нет задач</p>
          ) : (
            todos.map((todo) => (
              <div
                key={todo.id}
                className={cn(
                  "flex items-center gap-3 p-3 rounded-lg transition-colors",
                  todo.completed ? "bg-green-500/10" : "bg-muted/50",
                )}
              >
                <button
                  onClick={() => toggleTodo(todo.id)}
                  className={cn(
                    "h-5 w-5 rounded-full border-2 flex items-center justify-center transition-colors",
                    todo.completed
                      ? "bg-green-500 border-green-500 text-white"
                      : "border-muted-foreground hover:border-primary",
                  )}
                >
                  {todo.completed && <Check className="h-3 w-3" />}
                </button>
                <span className={cn("flex-1", todo.completed && "line-through text-muted-foreground")}>
                  {todo.text}
                </span>
                <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0" onClick={() => deleteTodo(todo.id)}>
                  <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              </div>
            ))
          )}
        </div>
      </ScrollArea>
    </div>
  )
}
