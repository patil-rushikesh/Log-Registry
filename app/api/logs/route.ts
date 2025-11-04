import { connectDB } from "@/lib/db"
import Log from "@/lib/models/log.model"
import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    await connectDB()

    const body = await request.json()
    const { user, event } = body

    if (!user || !event) {
      return NextResponse.json({ error: "User and event are required" }, { status: 400 })
    }

    const log = new Log({
      user,
      event,
      timestamp: new Date(),
    })

    await log.save()

    return NextResponse.json(log, { status: 201 })
  } catch (error) {
    console.error("Error creating log:", error)
    return NextResponse.json({ error: "Failed to create log entry" }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  try {
    await connectDB()

    const searchParams = request.nextUrl.searchParams
    const user = searchParams.get("user")
    const startDate = searchParams.get("startDate")
    const endDate = searchParams.get("endDate")

    const query: any = {}

    if (user) {
      query.user = { $regex: user, $options: "i" }
    }

    if (startDate || endDate) {
      query.timestamp = {}
      if (startDate) {
        query.timestamp.$gte = new Date(startDate)
      }
      if (endDate) {
        query.timestamp.$lte = new Date(endDate)
      }
    }

    const logs = await Log.find(query).sort({ timestamp: -1 }).lean()

    return NextResponse.json(logs, { status: 200 })
  } catch (error) {
    console.error("Error fetching logs:", error)
    return NextResponse.json({ error: "Failed to fetch logs" }, { status: 500 })
  }
}
