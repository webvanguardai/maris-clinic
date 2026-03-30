import Image from 'next/image'

const results = [
  {
    name: 'Juliana M.',
    treatment: 'Semi-Permanent Makeup',
    quote: "Mari transformed my brows completely. I wake up every morning looking polished without lifting a finger. Best decision I've made in Dubai.",
    image: 'https://images.unsplash.com/photo-1519817650390-64a93db51149?w=600&q=80&auto=format&fit=crop',
    alt: 'Glowing skin result',
  },
  {
    name: 'Sophia R.',
    treatment: 'HydraFacial',
    quote: 'The glow is unreal. I have never had skin this clear — and the team made me feel so relaxed throughout. Maris Clinic is my go-to now.',
    image: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=600&q=80&auto=format&fit=crop',
    alt: 'Skin brightening result',
  },
  {
    name: 'Layla K.',
    treatment: 'Face Injectables',
    quote: 'Natural, subtle, and exactly what I wanted. I look refreshed, not done. Mari truly understands aesthetics — the Brazilian approach is different.',
    image: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=600&q=80&auto=format&fit=crop',
    alt: 'Natural filler result',
  },
]

export default function Results() {
  return (
    <section id="results" className="py-20 bg-surface scroll-mt-16">
      <div className="max-w-7xl mx-auto px-5 lg:px-10">
        {/* Header */}
        <div className="mb-12">
          <p className="section-label mb-3">Patient Stories</p>
          <h2 className="font-display text-[48px] sm:text-[60px] font-light text-text-primary leading-tight">
            Real results.<br />
            <span className="italic text-rose-gold">Real people.</span>
          </h2>
        </div>

        {/* Founder callout */}
        <div className="mb-12 border border-rose-gold/30 p-8 bg-bg/60">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-rose-gold/20 flex items-center justify-center flex-shrink-0">
              <span className="font-display text-rose-gold text-xl font-semibold">M</span>
            </div>
            <div>
              <p className="font-display text-[22px] font-semibold text-text-primary">Mari Santos</p>
              <p className="text-[14px] text-text-secondary mt-0.5">
                Brazilian aesthetic expert with 10+ years in the beauty industry · Based in Dubai since 2017 · Founder of Maris Aesthetic Clinic
              </p>
            </div>
            <div className="sm:ml-auto flex-shrink-0">
              <div className="text-[11px] text-rose-gold font-medium tracking-widest uppercase border border-rose-gold/40 px-3 py-1.5">
                82K Instagram Followers
              </div>
            </div>
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {results.map((r) => (
            <div
              key={r.name}
              className="bg-bg border border-border overflow-hidden group hover:shadow-lg hover:shadow-rose-gold/10 transition-shadow duration-300"
            >
              {/* Image */}
              <div className="relative h-52 overflow-hidden">
                <Image
                  src={r.image}
                  alt={r.alt}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                {/* Treatment badge */}
                <div className="absolute top-4 left-4 bg-rose-gold px-3 py-1">
                  <span className="text-[10px] text-white font-medium tracking-widest uppercase">
                    {r.treatment}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <p className="text-[14px] text-text-secondary leading-relaxed mb-5 italic">
                  &ldquo;{r.quote}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-rose-gold/20 flex items-center justify-center">
                    <span className="font-display text-rose-gold text-sm font-semibold">
                      {r.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-[13px] text-text-primary">{r.name}</p>
                    <div className="flex gap-0.5 mt-0.5">
                      {'★★★★★'.split('').map((s, i) => (
                        <span key={i} className="text-rose-gold text-[11px]">{s}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
