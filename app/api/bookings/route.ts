import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

export const dynamic = 'force-dynamic'

function getClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  )
}

export async function POST(req: NextRequest) {
  const supabase = getClient()
  try {
    const body = await req.json()
    const { name, phone, email, pickup_date, pickup_time, notes, items } = body

    if (!name || !phone || !pickup_date || !pickup_time || !items?.length) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const { data, error } = await supabase
      .from('bookings')
      .insert([{ name, phone, email, pickup_date, pickup_time, notes, items }])
      .select()
      .single()

    if (error) throw error

    return NextResponse.json({ success: true, booking: data }, { status: 201 })
  } catch (err) {
    console.error('Booking error:', err)
    return NextResponse.json({ error: 'Failed to create booking' }, { status: 500 })
  }
}

export async function GET() {
  const supabase = getClient()
  try {
    const { data, error } = await supabase
      .from('bookings')
      .select('*')
      .order('pickup_date', { ascending: true })

    if (error) throw error
    return NextResponse.json(data)
  } catch (err) {
    console.error('Fetch error:', err)
    return NextResponse.json({ error: 'Failed to fetch bookings' }, { status: 500 })
  }
}
