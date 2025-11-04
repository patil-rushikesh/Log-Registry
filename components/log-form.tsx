"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface LogFormProps {
  onSuccess: () => void
}

export function LogForm({ onSuccess }: LogFormProps) {
  const [user, setUser] = useState("")
  const [event, setEvent] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    try {
      const response = await fetch("/api/logs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user, event }),
      })

      if (!response.ok) {
        throw new Error("Failed to create log")
      }

      setUser("")
      setEvent("")
      onSuccess()
    } catch (err) {
      setError("Failed to create log entry. Please try again.")
      console.error(err)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Create New Log</CardTitle>
        <CardDescription>Add a new log entry to the system</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">User</label>
            <Input
              type="email"
              placeholder="user@example.com"
              value={user}
              onChange={(e) => setUser(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Event</label>
            <Input
              type="text"
              placeholder="User logged in"
              value={event}
              onChange={(e) => setEvent(e.target.value)}
              required
            />
          </div>

          {error && <div className="bg-destructive/10 text-destructive px-3 py-2 rounded-md text-sm">{error}</div>}

          <Button type="submit" disabled={isLoading}>
            {isLoading ? "Submitting..." : "Submit Log"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
