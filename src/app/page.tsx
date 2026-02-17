import Link from "next/link"
import Image from "next/image"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <section className="min-h-screen">
        {/* Header */}
        <header className="flex items-center justify-between p-4 md:p-6 lg:p-8">
          <span className="font-mono text-[10px] tracking-wider text-muted-foreground uppercase">Camps by Mentee</span>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span className="font-mono text-[10px] tracking-wider text-accent uppercase">Now Accepting</span>
            </div>
            <Link
              href="#apply"
              className="font-mono text-[10px] tracking-wider text-muted-foreground hover:text-accent border border-border hover:border-accent px-3 py-1.5 rounded-full transition-all uppercase"
            >
              Apply
            </Link>
          </div>
        </header>

        {/* Main Content - Two column from md breakpoint */}
        <div className="flex flex-col md:flex-row">
          {/* Left Column - Sticky on md+ */}
          <div className="md:w-1/2 md:sticky md:top-0 md:h-screen md:flex md:flex-col p-4 md:p-6 lg:p-8 md:pr-0">
            {/* Image container */}
            <div className="relative flex-1 min-h-[300px] md:min-h-0 bg-secondary/30 rounded-xl overflow-hidden">
              <Image
                src="/images/6ix-producer.jpg"
                alt="6ix"
                fill
                className="object-cover"
                priority
              />
            </div>

            {/* Title & Tagline */}
            <div className="p-5 md:p-6 lg:p-10 bg-background">
              <div className="flex items-center gap-3 mb-3">
                <span className="font-mono text-[9px] tracking-wider text-accent uppercase">
                  Writers Camp
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[9px] tracking-wider text-emerald-400 bg-emerald-400/10 border border-emerald-400/30 px-2 py-0.5 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Applications Now Open
                </span>
              </div>
              <h1 className="text-2xl md:text-3xl lg:text-5xl font-medium tracking-tight text-foreground leading-tight mb-4">
                6ixCamp
              </h1>
              <p className="font-mono text-xs md:text-sm text-muted-foreground tracking-wide mb-2">
                Los Angeles — April 2026
              </p>
              <p className="text-muted-foreground text-sm md:text-base leading-relaxed max-w-md">
                A 2-day development camp for artists and producers.
              </p>
            </div>
          </div>

          {/* Right Column - Scrollable Cards */}
          <div className="md:w-1/2 p-4 md:p-6 lg:p-8 pb-24 md:pb-28 flex flex-col gap-3">
            {/* 15 Spots */}
            <div className="flex items-center justify-between py-3 px-4 rounded-lg border border-border bg-card">
              <span className="font-mono text-[10px] tracking-widest text-foreground uppercase">15 Spots</span>
              <span className="font-mono text-[9px] tracking-wider text-muted-foreground">Artists + Producers</span>
            </div>

            {/* What You Get header */}
            <span className="font-mono text-[9px] tracking-wider text-muted-foreground uppercase">The Experience</span>

            {/* Compact list */}
            <div className="bg-card rounded-xl border border-border divide-y divide-border">
              <div className="flex items-center gap-3 px-4 py-3">
                <div className="w-7 h-7 rounded-md bg-accent/10 flex items-center justify-center shrink-0">
                  <svg className="w-3.5 h-3.5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-4 0a1 1 0 01-1-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 01-1 1" />
                  </svg>
                </div>
                <div className="flex-1">
                  <span className="text-sm text-foreground">The Room</span>
                </div>
                <span className="font-mono text-[9px] text-muted-foreground">{"6ix's Studio, LA"}</span>
              </div>

              <div className="flex items-center gap-3 px-4 py-3">
                <div className="w-7 h-7 rounded-md bg-accent/10 flex items-center justify-center shrink-0">
                  <svg className="w-3.5 h-3.5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <span className="text-sm text-foreground">The Process</span>
                </div>
                <span className="font-mono text-[9px] text-muted-foreground">Watch a track built live</span>
              </div>

              <div className="flex items-center gap-3 px-4 py-3">
                <div className="w-7 h-7 rounded-md bg-accent/10 flex items-center justify-center shrink-0">
                  <svg className="w-3.5 h-3.5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
                  </svg>
                </div>
                <div className="flex-1">
                  <span className="text-sm text-foreground">Create Demos</span>
                </div>
                <span className="font-mono text-[9px] text-accent">Exec. Produced by 6ix</span>
              </div>

              <div className="flex items-center gap-3 px-4 py-3">
                <div className="w-7 h-7 rounded-md bg-accent/10 flex items-center justify-center shrink-0">
                  <svg className="w-3.5 h-3.5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <span className="text-sm text-foreground">The Documentary</span>
                </div>
                <span className="font-mono text-[9px] text-muted-foreground">BTS Camp Film</span>
              </div>

              <div className="flex items-center gap-3 px-4 py-3">
                <div className="w-7 h-7 rounded-md bg-accent/10 flex items-center justify-center shrink-0">
                  <svg className="w-3.5 h-3.5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <span className="text-sm text-foreground">Direct Feedback</span>
                </div>
                <span className="font-mono text-[9px] text-muted-foreground">From 6ix</span>
              </div>

              <div className="flex items-center gap-3 px-4 py-3">
                <div className="w-7 h-7 rounded-md bg-accent/10 flex items-center justify-center shrink-0">
                  <svg className="w-3.5 h-3.5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <span className="text-sm text-foreground">Community Access</span>
                </div>
                <span className="font-mono text-[9px] text-muted-foreground">6 months post-camp</span>
              </div>
            </div>

            {/* About 6ix */}
            <span className="font-mono text-[9px] tracking-wider text-muted-foreground uppercase mt-2">About 6ix</span>
            <div className="bg-card rounded-xl p-5 md:p-6 border border-border">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 rounded-full overflow-hidden bg-secondary shrink-0">
                  <Image
                    src="/images/6ix-producer.jpg"
                    alt="6ix"
                    width={48}
                    height={48}
                    className="object-cover w-full h-full"
                  />
                </div>
                <div>
                  <h3 className="text-base font-medium text-foreground">6ix</h3>
                  <p className="font-mono text-[10px] tracking-wider text-accent uppercase">Producer / Songwriter</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                Grammy-nominated producer and Logic&apos;s right hand since 2009. 6ix dropped out of pre-med 30 credits shy of his degree to bet everything on music — and built a catalog of over 50 tracks, four executive-produced albums, and the 9x platinum single &ldquo;1-800-273-8255.&rdquo;
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                In 2025, 6ix launched his solo career with debut album Homebody — proving he can do more than just make beats, he can captain a studio.
              </p>
            </div>

            {/* Apply CTA */}
            <Link
              href="#apply"
              id="apply"
              className="bg-card border border-border rounded-xl p-5 md:p-6 flex items-center justify-between hover:border-accent transition-colors group"
            >
              <div>
                <span className="font-mono text-[9px] tracking-wider uppercase text-muted-foreground block">Ready?</span>
                <span className="text-xl md:text-2xl font-medium mt-1 block text-foreground group-hover:text-accent transition-colors">Apply Now</span>
              </div>
              <svg
                className="w-5 h-5 text-muted-foreground group-hover:text-accent group-hover:translate-x-1 transition-all"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>

            {/* Footer */}
            <div className="flex items-center justify-between pt-4">
              <span className="font-mono text-[10px] tracking-wider text-muted-foreground uppercase">15 spots</span>
              <span className="font-mono text-[10px] tracking-wider text-muted-foreground uppercase">April 2026</span>
            </div>
          </div>
        </div>

        {/* Sticky Apply Bar */}
        <div className="fixed bottom-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-t border-border">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-3 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">6ixCamp</p>
              <p className="font-mono text-[9px] tracking-wider text-muted-foreground">15 SPOTS / LA / APRIL 2026</p>
            </div>
            <Link
              href="#apply"
              className="font-mono text-[10px] tracking-wider uppercase bg-accent text-accent-foreground px-6 py-2.5 rounded-full hover:bg-accent/90 transition-colors"
            >
              Apply Now
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
