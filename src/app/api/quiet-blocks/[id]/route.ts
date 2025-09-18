import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { getDatabase } from '@/lib/mongodb'
import { ObjectId } from 'mongodb'

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const supabase = await createClient()
    const { data: { user }, error: authError } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { id } = await params

    if (!ObjectId.isValid(id)) {
      return NextResponse.json({ error: 'Invalid block ID' }, { status: 400 })
    }

    const db = await getDatabase()
    const collection = db.collection('quiet_blocks')

    // Find the block and verify ownership
    const block = await collection.findOne({ 
      _id: new ObjectId(id),
      user_id: user.id 
    })

    if (!block) {
      return NextResponse.json({ error: 'Block not found or access denied' }, { status: 404 })
    }

    // Delete the block
    await collection.deleteOne({ _id: new ObjectId(id) })

    return NextResponse.json({ success: true, message: 'Block deleted successfully' })
  } catch (error) {
    console.error('Error deleting quiet block:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
