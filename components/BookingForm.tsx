'use client'

import { useState } from 'react'
import DatePicker from 'react-datepicker'
import 'react-datepicker/dist/react-datepicker.css'
import toast from 'react-hot-toast'
import { products, categoryLabels, type ProductCategory } from '@/lib/products'
import { addDays, isSunday } from 'date-fns'

interface OrderItem {
  productId: string
  quantity: number
}

const timeSlots = [
  '08:00 – 09:00',
  '09:00 – 10:00',
  '10:00 – 11:00',
  '11:00 – 12:00',
  '12:00 – 13:00',
  '13:00 – 14:00',
  '14:00 – 15:00',
  '15:00 – 16:00',
  '16:00 – 17:00',
  '17:00 – 18:00',
]

const categories: ProductCategory[] = ['dairy', 'cheese', 'mouneh']

function isAvailableDay(date: Date) {
  return !isSunday(date) && date > addDays(new Date(), 0)
}

export default function BookingForm() {
  const [step, setStep] = useState<1 | 2 | 3>(1)
  const [items, setItems] = useState<OrderItem[]>([])
  const [pickupDate, setPickupDate] = useState<Date | null>(null)
  const [pickupTime, setPickupTime] = useState('')
  const [form, setForm] = useState({ name: '', phone: '', email: '', notes: '' })
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(false)

  const updateQty = (productId: string, qty: number) => {
    if (qty === 0) {
      setItems((prev) => prev.filter((i) => i.productId !== productId))
    } else {
      setItems((prev) => {
        const existing = prev.find((i) => i.productId === productId)
        if (existing) return prev.map((i) => (i.productId === productId ? { ...i, quantity: qty } : i))
        return [...prev, { productId, quantity: qty }]
      })
    }
  }

  const getQty = (productId: string) =>
    items.find((i) => i.productId === productId)?.quantity ?? 0

  const totalItems = items.reduce((acc, i) => acc + i.quantity, 0)

  const handleSubmit = async () => {
    if (!form.name || !form.phone) {
      toast.error('Please enter your name and phone number.')
      return
    }
    setLoading(true)
    try {
      const payload = {
        ...form,
        pickup_date: pickupDate?.toISOString().split('T')[0],
        pickup_time: pickupTime,
        items: items.map((i) => ({
          ...i,
          name: products.find((p) => p.id === i.productId)?.name,
        })),
      }
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (!res.ok) throw new Error('Request failed')
      setDone(true)
      toast.success('Booking confirmed! We will call you shortly.')
    } catch {
      toast.error('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  if (done) {
    return (
      <div className="text-center py-20 bg-white rounded-3xl shadow-sm border border-stone-100 px-8">
        <div className="text-6xl mb-4">🌿</div>
        <h2 className="font-display text-3xl font-bold text-farm-green-800 mb-3">
          Booking Confirmed!
        </h2>
        <p className="text-stone-500 max-w-md mx-auto mb-2">
          Thank you, <strong>{form.name}</strong>! Your pickup is set for{' '}
          <strong>{pickupDate?.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}</strong>{' '}
          at <strong>{pickupTime}</strong>.
        </p>
        <p className="text-stone-400 text-sm mb-8">
          We will call <strong>{form.phone}</strong> to confirm your order and answer any questions.
        </p>
        <button
          onClick={() => { setDone(false); setStep(1); setItems([]); setPickupDate(null); setPickupTime(''); setForm({ name: '', phone: '', email: '', notes: '' }) }}
          className="bg-farm-green-700 text-white px-8 py-3 rounded-full hover:bg-farm-green-800 transition-colors font-semibold"
        >
          Make Another Booking
        </button>
      </div>
    )
  }

  return (
    <div>
      {/* Step indicators */}
      <div className="flex items-center justify-center gap-2 mb-10">
        {([1, 2, 3] as const).map((s) => (
          <div key={s} className="flex items-center gap-2">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${
                step >= s ? 'bg-farm-green-700 text-white' : 'bg-stone-200 text-stone-500'
              }`}
            >
              {step > s ? '✓' : s}
            </div>
            {s < 3 && (
              <div className={`w-16 h-0.5 transition-colors ${step > s ? 'bg-farm-green-500' : 'bg-stone-200'}`} />
            )}
          </div>
        ))}
      </div>
      <div className="flex justify-center gap-12 text-xs text-stone-500 mb-10 -mt-6">
        <span className={step === 1 ? 'text-farm-green-700 font-semibold' : ''}>Select Products</span>
        <span className={step === 2 ? 'text-farm-green-700 font-semibold' : ''}>Pick Date & Time</span>
        <span className={step === 3 ? 'text-farm-green-700 font-semibold' : ''}>Your Details</span>
      </div>

      {/* Step 1: Products */}
      {step === 1 && (
        <div className="bg-white rounded-3xl shadow-sm border border-stone-100 p-6 md:p-8">
          <h2 className="font-display text-2xl font-bold text-farm-green-800 mb-6">
            What would you like?
          </h2>

          {categories.map((cat) => (
            <div key={cat} className="mb-8">
              <h3 className="font-semibold text-stone-700 mb-3 flex items-center gap-2">
                {categoryLabels[cat]}
              </h3>
              <div className="space-y-3">
                {products.filter((p) => p.category === cat).map((p) => {
                  const qty = getQty(p.id)
                  return (
                    <div
                      key={p.id}
                      className={`flex items-center justify-between p-4 rounded-xl border transition-colors ${
                        qty > 0 ? 'border-farm-green-300 bg-farm-green-50' : 'border-stone-100 bg-stone-50 hover:border-stone-200'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{p.emoji}</span>
                        <div>
                          <p className="font-medium text-stone-800 text-sm">{p.name}</p>
                          <p className="text-xs text-stone-400">{p.unit}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQty(p.id, Math.max(0, qty - 1))}
                          className="w-8 h-8 rounded-full bg-white border border-stone-200 text-stone-600 hover:border-farm-green-400 hover:text-farm-green-700 font-bold transition-colors flex items-center justify-center"
                          disabled={qty === 0}
                        >
                          −
                        </button>
                        <span className="w-8 text-center text-sm font-semibold text-stone-700">
                          {qty}
                        </span>
                        <button
                          onClick={() => updateQty(p.id, qty + 1)}
                          className="w-8 h-8 rounded-full bg-farm-green-700 text-white hover:bg-farm-green-800 font-bold transition-colors flex items-center justify-center"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          ))}

          {/* Summary bar */}
          <div className="flex items-center justify-between mt-4 pt-4 border-t border-stone-100">
            <p className="text-sm text-stone-500">
              {totalItems === 0 ? 'No items selected yet' : `${totalItems} item${totalItems > 1 ? 's' : ''} selected`}
            </p>
            <button
              onClick={() => {
                if (items.length === 0) { toast.error('Please select at least one product.'); return }
                setStep(2)
              }}
              className="bg-farm-green-700 text-white px-8 py-3 rounded-full hover:bg-farm-green-800 transition-colors font-semibold disabled:opacity-50"
            >
              Next: Choose Date →
            </button>
          </div>
        </div>
      )}

      {/* Step 2: Date & Time */}
      {step === 2 && (
        <div className="bg-white rounded-3xl shadow-sm border border-stone-100 p-6 md:p-8">
          <h2 className="font-display text-2xl font-bold text-farm-green-800 mb-2">
            When will you come?
          </h2>
          <p className="text-stone-400 text-sm mb-8">We are open Saturday to Thursday, 8 am – 6 pm.</p>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <label className="block text-sm font-semibold text-stone-700 mb-2">
                Pickup Date *
              </label>
              <DatePicker
                selected={pickupDate}
                onChange={(d) => setPickupDate(d)}
                minDate={addDays(new Date(), 1)}
                filterDate={isAvailableDay}
                placeholderText="Select a date"
                dateFormat="EEEE, MMMM d, yyyy"
                className="w-full"
              />
              <p className="text-xs text-stone-400 mt-1">Sundays are closed</p>
            </div>

            <div>
              <label className="block text-sm font-semibold text-stone-700 mb-2">
                Pickup Time *
              </label>
              <div className="grid grid-cols-2 gap-2">
                {timeSlots.map((slot) => (
                  <button
                    key={slot}
                    onClick={() => setPickupTime(slot)}
                    className={`py-2 px-3 rounded-lg text-sm font-medium border transition-colors ${
                      pickupTime === slot
                        ? 'bg-farm-green-700 text-white border-farm-green-700'
                        : 'bg-white text-stone-600 border-stone-200 hover:border-farm-green-400'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between mt-8 pt-4 border-t border-stone-100">
            <button
              onClick={() => setStep(1)}
              className="text-stone-500 hover:text-stone-700 font-medium text-sm"
            >
              ← Back
            </button>
            <button
              onClick={() => {
                if (!pickupDate) { toast.error('Please select a pickup date.'); return }
                if (!pickupTime) { toast.error('Please select a pickup time slot.'); return }
                setStep(3)
              }}
              className="bg-farm-green-700 text-white px-8 py-3 rounded-full hover:bg-farm-green-800 transition-colors font-semibold"
            >
              Next: Your Details →
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Contact info */}
      {step === 3 && (
        <div className="bg-white rounded-3xl shadow-sm border border-stone-100 p-6 md:p-8">
          <h2 className="font-display text-2xl font-bold text-farm-green-800 mb-2">
            Your Details
          </h2>
          <p className="text-stone-400 text-sm mb-8">We will call you to confirm your order.</p>

          {/* Order summary */}
          <div className="bg-farm-green-50 border border-farm-green-100 rounded-2xl p-4 mb-8">
            <h3 className="font-semibold text-farm-green-800 text-sm mb-3">Order Summary</h3>
            <div className="space-y-1">
              {items.map((item) => {
                const product = products.find((p) => p.id === item.productId)
                return (
                  <div key={item.productId} className="flex justify-between text-sm text-stone-600">
                    <span>{product?.emoji} {product?.name}</span>
                    <span className="font-medium">× {item.quantity}</span>
                  </div>
                )
              })}
            </div>
            <div className="mt-3 pt-3 border-t border-farm-green-200 text-sm text-farm-green-700">
              📅 {pickupDate?.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })} · {pickupTime}
            </div>
          </div>

          <div className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-stone-700 mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  className="w-full px-4 py-2.5 border border-stone-200 rounded-lg text-sm focus:outline-none focus:border-farm-green-500 focus:ring-2 focus:ring-farm-green-100"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-stone-700 mb-1.5">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+961 ..."
                  className="w-full px-4 py-2.5 border border-stone-200 rounded-lg text-sm focus:outline-none focus:border-farm-green-500 focus:ring-2 focus:ring-farm-green-100"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-stone-700 mb-1.5">
                Email <span className="text-stone-400 font-normal">(optional)</span>
              </label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="your@email.com"
                className="w-full px-4 py-2.5 border border-stone-200 rounded-lg text-sm focus:outline-none focus:border-farm-green-500 focus:ring-2 focus:ring-farm-green-100"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-stone-700 mb-1.5">
                Notes <span className="text-stone-400 font-normal">(optional)</span>
              </label>
              <textarea
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                placeholder="Any special requests or questions..."
                rows={3}
                className="w-full px-4 py-2.5 border border-stone-200 rounded-lg text-sm focus:outline-none focus:border-farm-green-500 focus:ring-2 focus:ring-farm-green-100 resize-none"
              />
            </div>
          </div>

          <div className="flex items-center justify-between mt-8 pt-4 border-t border-stone-100">
            <button
              onClick={() => setStep(2)}
              className="text-stone-500 hover:text-stone-700 font-medium text-sm"
            >
              ← Back
            </button>
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="bg-farm-green-700 text-white px-8 py-3 rounded-full hover:bg-farm-green-800 transition-colors font-semibold disabled:opacity-60 flex items-center gap-2"
            >
              {loading ? (
                <>
                  <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                  </svg>
                  Confirming...
                </>
              ) : (
                '✓ Confirm Booking'
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
