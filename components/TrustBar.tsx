const trust = [
  { icon: '✦', label: 'DHA Licensed Clinic' },
  { icon: '★', label: '4.9★ · Google Reviews' },
  { icon: '◈', label: '2,000+ Procedures Performed' },
  { icon: '✦', label: 'Brazilian Aesthetic Concept' },
  { icon: '◈', label: 'Since 2017 · Jumeirah 1' },
]

export default function TrustBar() {
  return (
    <div className="bg-surface text-text-primary overflow-hidden border-y border-border">
      <div className="flex flex-wrap justify-center sm:justify-between items-center px-6 sm:px-10 lg:px-16">
        {trust.map((item, i) => (
          <div
            key={i}
            className="flex items-center gap-2.5 py-4 px-4 sm:px-6 border-r border-border last:border-r-0"
          >
            <span className="text-rose-gold text-xs">{item.icon}</span>
            <span className="text-[12px] font-medium tracking-widest uppercase text-text-secondary whitespace-nowrap">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
