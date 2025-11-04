"use client"

import { useState, useEffect } from "react"
import { LogFilter } from "@/components/log-filter"
import { LogTable } from "@/components/log-table"
import { LogForm } from "@/components/log-form"

interface Log {
  _id: string
  timestamp: string
  user: string
  event: string
}

export default function LogManagementDashboard() {
  const [logs, setLogs] = useState<Log[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [filters, setFilters] = useState({
    user: "",
    startDate: undefined as Date | undefined,
    endDate: undefined as Date | undefined,
  })

  const fetchLogs = async () => {
    setIsLoading(true)
    try {
      const params = new URLSearchParams()

      if (filters.user) {
        params.append("user", filters.user)
      }
      if (filters.startDate) {
        params.append("startDate", filters.startDate.toISOString())
      }
      if (filters.endDate) {
        const endOfDay = new Date(filters.endDate)
        endOfDay.setHours(23, 59, 59, 999)
        params.append("endDate", endOfDay.toISOString())
      }

      const response = await fetch(`/api/logs?${params.toString()}`)
      if (!response.ok) throw new Error("Failed to fetch logs")

      const data = await response.json()
      setLogs(data)
    } catch (error) {
      console.error("Error fetching logs:", error)
      setLogs([])
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchLogs()
  }, [])

  const handleApplyFilters = () => {
    fetchLogs()
  }

  const handleClearFilters = () => {
    setFilters({
      user: "",
      startDate: undefined,
      endDate: undefined,
    })
    setLogs([])
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="container mx-auto py-8 px-4">
        <div className="space-y-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Log Management Dashboard</h1>
            <p className="text-muted-foreground">Create, view, and filter log entries from your system</p>
          </div>

          <LogForm onSuccess={fetchLogs} />

          <div className="space-y-4">
            <h2 className="text-xl font-semibold">Filters</h2>
            <LogFilter
              user={filters.user}
              startDate={filters.startDate}
              endDate={filters.endDate}
              onUserChange={(value) => setFilters({ ...filters, user: value })}
              onStartDateChange={(date) => setFilters({ ...filters, startDate: date })}
              onEndDateChange={(date) => setFilters({ ...filters, endDate: date })}
              onApply={handleApplyFilters}
              onClear={handleClearFilters}
            />
          </div>

          <div className="space-y-4">
            <h2 className="text-xl font-semibold">Logs</h2>
            <LogTable logs={logs} isLoading={isLoading} />
          </div>
        </div>
      </div>
    </main>
  )
}
