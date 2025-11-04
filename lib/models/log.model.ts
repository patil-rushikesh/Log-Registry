import mongoose, { type Document, Schema } from "mongoose"

export interface ILog extends Document {
  timestamp: Date
  user: string
  event: string
}

const logSchema = new Schema<ILog>({
  timestamp: {
    type: Date,
    default: Date.now,
    index: true,
  },
  user: {
    type: String,
    required: true,
    index: true,
  },
  event: {
    type: String,
    required: true,
  },
})

let Log: mongoose.Model<ILog>

if (mongoose.models.Log) {
  Log = mongoose.models.Log as mongoose.Model<ILog>
} else {
  Log = mongoose.model<ILog>("Log", logSchema)
}

export default Log
