import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'
import { MongoClient } from "https://deno.land/x/mongo@v0.31.1/mod.ts"

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    // Initialize Supabase client
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    const supabase = createClient(supabaseUrl, supabaseServiceKey)

    // Initialize MongoDB client
    const mongoUri = Deno.env.get('MONGODB_URI')!
    const mongoClient = new MongoClient()
    await mongoClient.connect(mongoUri)
    const db = mongoClient.database(Deno.env.get('MONGODB_DB_NAME') || 'studynest')
    const collection = db.collection('quiet_blocks')

    // Calculate time range (next 10 minutes)
    const now = new Date()
    const tenMinutesFromNow = new Date(now.getTime() + 10 * 60 * 1000)

    // Find blocks starting within the next 10 minutes that haven't been notified
    const upcomingBlocks = await collection.find({
      start_time: {
        $gte: now,
        $lte: tenMinutesFromNow
      },
      notified: false
    }).toArray()

    console.log(`Found ${upcomingBlocks.length} blocks to notify`)

    let notificationsSent = 0
    let errors = []

    for (const block of upcomingBlocks) {
      try {
        // Get user email from Supabase
        const { data: user, error: userError } = await supabase.auth.admin.getUserById(block.user_id)
        
        if (userError || !user) {
          console.error(`User not found for block ${block._id}:`, userError)
          errors.push(`User not found for block ${block._id}`)
          continue
        }

        const userEmail = user.user.email
        if (!userEmail) {
          console.error(`No email found for user ${block.user_id}`)
          errors.push(`No email found for user ${block.user_id}`)
          continue
        }

        // Format the start time
        const startTime = new Date(block.start_time).toLocaleString('en-US', {
          weekday: 'long',
          year: 'numeric',
          month: 'long',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
          timeZoneName: 'short'
        })

        // Send email notification using Supabase's email service
        const emailResponse = await fetch(`${supabaseUrl}/functions/v1/send-email`, {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${supabaseServiceKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            to: userEmail,
            subject: 'StudyNest Reminder: Your quiet study session is starting soon!',
            html: `
              <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 10px;">
                <div style="background: white; padding: 30px; border-radius: 10px; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);">
                  <h1 style="color: #333; text-align: center; margin-bottom: 20px;">📚 StudyNest Reminder</h1>
                  <p style="color: #666; font-size: 16px; line-height: 1.6; text-align: center;">
                    Reminder: Your quiet study session begins at <strong>${startTime}</strong>
                  </p>
                  <p style="color: #666; font-size: 14px; text-align: center; margin-top: 20px;">
                    Time to focus and make the most of your study session! 🎯
                  </p>
                </div>
              </div>
            `,
            text: `Reminder: Your quiet study session begins at ${startTime}. Time to focus and make the most of your study session!`
          })
        })

        if (!emailResponse.ok) {
          const errorText = await emailResponse.text()
          console.error(`Failed to send email to ${userEmail}:`, errorText)
          errors.push(`Failed to send email to ${userEmail}: ${errorText}`)
          continue
        }

        // Mark as notified
        await collection.updateOne(
          { _id: block._id },
          { $set: { notified: true } }
        )

        notificationsSent++
        console.log(`Notification sent to ${userEmail} for block starting at ${startTime}`)

      } catch (error) {
        console.error(`Error processing block ${block._id}:`, error)
        errors.push(`Error processing block ${block._id}: ${error.message}`)
      }
    }

    await mongoClient.close()

    return new Response(
      JSON.stringify({
        success: true,
        notificationsSent,
        totalBlocks: upcomingBlocks.length,
        errors: errors.length > 0 ? errors : undefined
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200,
      }
    )

  } catch (error) {
    console.error('Error in notify-quiet-blocks function:', error)
    return new Response(
      JSON.stringify({
        success: false,
        error: error.message
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 500,
      }
    )
  }
})
