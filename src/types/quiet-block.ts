export interface QuietBlock {
  _id?: string
  user_id: string
  start_time: Date
  end_time: Date
  created_at: Date
  notified: boolean
}

export interface CreateQuietBlockRequest {
  start_time: string
  end_time: string
}

export interface QuietBlockResponse {
  success: boolean
  data?: QuietBlock
  error?: string
}
