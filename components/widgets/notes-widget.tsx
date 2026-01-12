"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Plus, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"

interface NotesWidgetProps {
  config: Record<string, unknown>
  onUpdateConfig: (config: Record<string, unknown>) => void
  showSettings: boolean
  onCloseSettings: () => void
  widgetId: string
}

interface Note {
  id: string
  text: string
  createdAt: number
}

export function NotesWidget({ config, onUpdateConfig, showSettings, onCloseSettings, widgetId }: NotesWidgetProps) {
  const [notes, setNotes] = useState<Note[]>([])
  const [newNote, setNewNote] = useState("")

  useEffect(() => {
    const savedNotes = localStorage.getItem(`notes_${widgetId}`)
    if (savedNotes) {
      setNotes(JSON.parse(savedNotes))
    }
  }, [widgetId])

  useEffect(() => {
    localStorage.setItem(`notes_${widgetId}`, JSON.stringify(notes))
  }, [notes, widgetId])

  const addNote = () => {
    if (!newNote.trim()) return

    const note: Note = {
      id: Date.now().toString(),
      text: newNote.trim(),
      createdAt: Date.now(),
    }

    setNotes((prev) => [note, ...prev])
    setNewNote("")
  }

  const deleteNote = (id: string) => {
    setNotes((prev) => prev.filter((n) => n.id !== id))
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      addNote()
    }
  }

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
          value={newNote}
          onChange={(e) => setNewNote(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Новая заметка..."
        />
        <Button onClick={addNote} size="icon">
          <Plus className="h-4 w-4" />
        </Button>
      </div>

      <ScrollArea className="h-[200px]">
        <div className="space-y-2">
          {notes.length === 0 ? (
            <p className="text-center text-muted-foreground py-4">Нет заметок</p>
          ) : (
            notes.map((note) => (
              <div
                key={note.id}
                className="flex items-center justify-between p-3 bg-muted/50 rounded-lg border-l-4 border-primary"
              >
                <p className="flex-1 break-words">{note.text}</p>
                <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0" onClick={() => deleteNote(note.id)}>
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
