import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { getDatabase } from '@/lib/mongodb'
import { QuietBlock, CreateQuietBlockRequest } from '@/types/quiet-block'

export async function GET() {
  try {
    const supabase = await createClient()
    const { data: { user }, error: authError } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const db = await getDatabase()
    const collection = db.collection('quiet_blocks')
    
    const blocks = await collection
      .find({ user_id: user.id })
      .sort({ start_time: 1 })
      .toArray()

    return NextResponse.json({ success: true, data: blocks })
  } catch (error) {
    console.error('Error fetching quiet blocks:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()
    const { data: { user }, error: authError } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body: CreateQuietBlockRequest = await request.json()
    const { start_time, end_time } = body

    // Validate input
    const startDate = new Date(start_time)
    const endDate = new Date(end_time)

    if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) {
      return NextResponse.json({ error: 'Invalid date format' }, { status: 400 })
    }

    if (endDate <= startDate) {
      return NextResponse.json({ error: 'End time must be after start time' }, { status: 400 })
    }

    const db = await getDatabase()
    const collection = db.collection('quiet_blocks')

    // Check for overlapping blocks
    const overlappingBlocks = await collection.find({
      user_id: user.id,
      $or: [
        {
          start_time: { $lt: endDate },
          end_time: { $gt: startDate }
        }
      ]
    }).toArray()

    if (overlappingBlocks.length > 0) {
      return NextResponse.json({ 
        error: 'This time slot overlaps with an existing quiet block' 
      }, { status: 400 })
    }

    // Create new quiet block
    const newBlock: Omit<QuietBlock, '_id'> = {
      user_id: user.id,
      start_time: startDate,
      end_time: endDate,
      created_at: new Date(),
      notified: false
    }

    const result = await collection.insertOne(newBlock)
    const insertedBlock = await collection.findOne({ _id: result.insertedId })

    return NextResponse.json({ success: true, data: insertedBlock })
  } catch (error) {
    console.error('Error creating quiet block:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
