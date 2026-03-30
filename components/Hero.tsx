import Image from 'next/image'

export default function Hero() {
  return (
    <section className="pt-16 min-h-screen flex flex-col lg:flex-row">
      {/* LEFT — Editorial text */}
      <div className="flex-1 flex flex-col justify-center px-6 sm:px-10 lg:px-16 xl:px-24 py-16 lg:py-0 bg-bg">
        <div className="max-w-xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 border border-rose-gold/40 px-4 py-2 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-rose-gold" />
            <p className="text-[11px] text-rose-gold font-medium tracking-widest uppercase">The only Brazilian clinic in UAE</p>
          </div>

          {/* Headline */}
          <h1 className="font-display text-[52px] sm:text-[64px] lg:text-[72px] xl:text-[80px] leading-[1.0] font-light text-text-primary mb-5">
            Precision aesthetics.<br />
            <span className="italic text-rose-gold">Inspired by Brazil.</span><br />
            Refined in Dubai.
          </h1>

          {/* Subline */}
          <p className="text-[15px] text-text-secondary font-medium tracking-wide mb-10">
            Founded by Mari Santos&nbsp;&nbsp;·&nbsp;&nbsp;Jumeirah 1, Dubai&nbsp;&nbsp;·&nbsp;&nbsp;DHA Licensed
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#booking" className="btn-primary">
              Book a Consultation
            </a>
            <a href="#treatments" className="btn-outline">
              View Treatments
            </a>
          </div>

          {/* Stats row */}
          <div className="mt-14 flex gap-8 border-t border-border pt-8">
            <div>
              <p className="font-display text-[32px] font-semibold text-text-primary leading-none">2,000+</p>
              <p className="text-[12px] text-text-secondary mt-1 tracking-wide uppercase">Procedures performed</p>
            </div>
            <div className="w-px bg-border" />
            <div>
              <p className="font-display text-[32px] font-semibold text-text-primary leading-none">4.9★</p>
              <p className="text-[12px] text-text-secondary mt-1 tracking-wide uppercase">Google reviews</p>
            </div>
            <div className="w-px bg-border" />
            <div>
              <p className="font-display text-[32px] font-semibold text-text-primary leading-none">Since 2017</p>
              <p className="text-[12px] text-text-secondary mt-1 tracking-wide uppercase">In Dubai</p>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT — Full-height image */}
      <div className="lg:w-[48%] xl:w-[52%] relative h-[55vw] lg:h-auto min-h-[320px]">
        <Image
          src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=1200&q=90&auto=format&fit=crop"
          alt="Maris Aesthetic Clinic — luxury facial treatment, warm premium atmosphere"
          fill
          priority
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 52vw"
        />
        {/* Warm overlay */}
        <div className="absolute inset-0 bg-gradient-to-l from-black/20 to-transparent" />
        {/* Badge */}
        <div className="absolute bottom-6 left-6 bg-bg/95 backdrop-blur-sm px-5 py-3 border border-border shadow-md">
          <p className="text-[11px] text-text-secondary uppercase tracking-widest mb-0.5">Founded by</p>
          <p className="font-display text-[16px] font-semibold text-text-primary">Mari Santos · Brazilian Expert</p>
        </div>
      </div>
    </section>
  )
}
