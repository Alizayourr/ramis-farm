const steps = [
  {
    number: '01',
    icon: '🛒',
    title: 'Choose Your Products',
    description:
      'Browse our full catalog and select what you want — dairy, cheese, mouneh, or all three.',
  },
  {
    number: '02',
    icon: '📅',
    title: 'Pick a Date & Time',
    description:
      'Choose a pickup slot that works for you. We are open Saturday through Thursday, 8 am to 6 pm.',
  },
  {
    number: '03',
    icon: '✅',
    title: 'We Confirm Your Order',
    description:
      'We will call you to confirm your booking and prepare everything fresh on the day.',
  },
  {
    number: '04',
    icon: '🌿',
    title: 'Pick Up & Enjoy',
    description:
      'Come to the farm, breathe the mountain air, and collect your fresh organic produce.',
  },
]

export default function HowItWorks() {
  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-farm-green-600 font-semibold text-sm tracking-widest uppercase">
            Simple process
          </span>
          <h2 className="font-display text-4xl font-bold text-farm-green-800 mt-2 mb-4">
            How It Works
          </h2>
          <p className="text-stone-500 max-w-md mx-auto">
            Booking your fresh farm products takes less than 2 minutes.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <div key={step.number} className="relative text-center">
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-10 left-1/2 w-full border-t-2 border-dashed border-farm-green-200" />
              )}
              <div className="relative z-10 inline-flex items-center justify-center w-20 h-20 bg-farm-green-50 rounded-full mb-4 text-3xl">
                {step.icon}
              </div>
              <div className="text-xs font-bold text-farm-green-400 tracking-widest mb-1">
                STEP {step.number}
              </div>
              <h3 className="font-semibold text-farm-green-800 mb-2">{step.title}</h3>
              <p className="text-stone-500 text-sm leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
