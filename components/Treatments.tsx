import Image from 'next/image'

const treatments = [
  {
    name: 'Face Injectables',
    tagline: 'Botox & fillers expertly delivered to smooth lines, restore volume, and sculpt natural-looking facial contours — zero downtime.',
    duration: '30–60 min',
    price: 'from AED 800',
    image: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=900&q=85&auto=format&fit=crop',
    alt: 'Botox and filler treatment',
  },
  {
    name: 'Facials & Hydrafacial',
    tagline: 'Advanced facials including HydraFacial and 24K Gold treatments — deep cleanse, hydrate, and illuminate your skin in a single session.',
    duration: '60–90 min',
    price: 'from AED 600',
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=900&q=85&auto=format&fit=crop',
    alt: 'Luxury facial treatment',
  },
  {
    name: 'Semi-Permanent Makeup',
    tagline: "Mari Santos's signature specialty — microblading, ombre brows, lip blush, and eyeliner. Wake up flawless, every day.",
    duration: '90–120 min',
    price: 'from AED 1,200',
    image: 'https://images.unsplash.com/photo-1583001931096-959e9a1a6223?w=900&q=85&auto=format&fit=crop',
    alt: 'Semi-permanent makeup treatment',
  },
  {
    name: 'Laser Hair Removal',
    tagline: 'Permanent hair reduction with medical-grade laser technology — smooth, silky skin with precision targeting for all skin tones.',
    duration: '30–60 min',
    price: 'from AED 500',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=900&q=85&auto=format&fit=crop',
    alt: 'Laser hair removal treatment',
  },
  {
    name: 'Body Treatments',
    tagline: 'Sculpt, tone, and tighten. Our body treatments target stubborn fat and cellulite using the latest non-invasive technologies.',
    duration: '45–90 min',
    price: 'from AED 1,500',
    image: 'https://images.unsplash.com/photo-1551763163-adb9b6a26a94?w=900&q=85&auto=format&fit=crop',
    alt: 'Body sculpting treatment',
  },
  {
    name: 'Hair Loss Treatments',
    tagline: 'PRP therapy and advanced hair restoration protocols to reactivate dormant follicles and restore confidence.',
    duration: '60–75 min',
    price: 'from AED 1,500',
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=900&q=85&auto=format&fit=crop',
    alt: 'Hair loss treatment',
  },
  {
    name: 'Face Treatments',
    tagline: 'Medical-grade skin treatments targeting pigmentation, texture, and signs of ageing — science-backed visible results.',
    duration: '45–75 min',
    price: 'from AED 700',
    image: 'https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=900&q=85&auto=format&fit=crop',
    alt: 'Face skin treatment',
  },
  {
    name: 'Treatments for Men',
    tagline: "Aesthetic solutions tailored for men — grooming injectables, facials, laser, and body sculpting. Look sharp, feel confident.",
    duration: '30–90 min',
    price: 'from AED 600',
    image: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=900&q=85&auto=format&fit=crop',
    alt: 'Aesthetic treatments for men',
  },
]

export default function Treatments() {
  return (
    <section id="treatments" className="py-20 bg-bg scroll-mt-16">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-5 lg:px-10 mb-14">
        <p className="section-label mb-3">Our Treatments</p>
        <h2 className="font-display text-[48px] sm:text-[60px] font-light text-text-primary leading-tight max-w-xl">
          Every treatment.<br />
          <span className="italic text-rose-gold">Expertly delivered.</span>
        </h2>
        <p className="mt-4 text-text-secondary text-[15px] max-w-lg">
          Brazilian aesthetic expertise meets Dubai luxury — a curated menu of treatments from our specialist team led by Mari Santos.
        </p>
      </div>

      {/* Alternating rows */}
      <div className="space-y-0">
        {treatments.map((t, i) => {
          const isEven = i % 2 === 0
          return (
            <div
              key={t.name}
              className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} border-t border-border`}
            >
              {/* Image */}
              <div className="lg:w-1/2 relative h-[260px] sm:h-[320px] lg:h-[400px]">
                <Image
                  src={t.image}
                  alt={t.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>

              {/* Details */}
              <div
                className={`lg:w-1/2 flex flex-col justify-center px-8 sm:px-12 lg:px-16 py-10 lg:py-0 ${
                  isEven ? 'bg-bg' : 'bg-surface'
                }`}
              >
                <p className="section-label mb-3">{t.duration}</p>
                <h3 className="font-display text-[36px] sm:text-[44px] font-light text-text-primary leading-tight mb-3">
                  {t.name}
                </h3>
                <p className="text-[15px] text-text-secondary leading-relaxed mb-5 max-w-sm">
                  {t.tagline}
                </p>
                <p className="font-display text-[24px] text-rose-gold font-semibold mb-7">
                  {t.price}
                </p>
                <a
                  href="#booking"
                  className="btn-primary self-start"
                >
                  Book This Treatment
                </a>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
