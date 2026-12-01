import { Button } from "@/components/ui/button"
import { TallySignupButton } from "@/components/site/tally-signup"
import { Container } from "@/components/site/primitives"
import { CalliDesktop } from "@/components/site/calli-desktop"

function Hero() {
  return (
    <section
      id="top"
      className="relative isolate overflow-hidden bg-linear-to-b from-tint-surface/45 via-background to-background pt-28 pb-14 sm:pt-32 sm:pb-20"
    >
      <Container className="grid max-w-7xl items-center gap-9 lg:grid-cols-[minmax(20rem,0.74fr)_minmax(0,1.26fr)] lg:gap-12">
        <div className="max-w-[36rem]">
          <p className="mb-5 text-sm font-semibold text-primary">
            EuryOS design preview
          </p>
          <h1 className="text-[clamp(2.5rem,4.4vw,3.85rem)] leading-[1.04] font-semibold tracking-[-0.053em] text-balance">
            <span className="block">A familiar computer.</span>
            <span className="block">Every app in its own space.</span>
          </h1>
          <p className="mt-5 max-w-[32rem] text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
            EuryOS is being designed to give each app its own protected space
            and let you decide when it can reach your files, camera, or network.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-2.5">
            <TallySignupButton size="lg" className="h-11 rounded-full px-5" />
            <Button
              asChild
              variant="secondary"
              size="lg"
              className="h-11 rounded-full px-5"
            >
              <a href="#experience">Explore Calli</a>
            </Button>
          </div>
        </div>
        <figure className="min-w-0">
          <div className="rounded-[1.15rem] border border-border bg-card p-1.5 shadow-[0_20px_56px_-37px_color-mix(in_srgb,var(--primary)_55%,transparent)] sm:rounded-[1.45rem] sm:p-2">
            <CalliDesktop hero className="rounded-[0.8rem] sm:rounded-[1rem]" />
          </div>
          <figcaption className="mt-3 text-center text-sm text-muted-foreground">
            Calli desktop · design preview
          </figcaption>
        </figure>
      </Container>
    </section>
  )
}

export { Hero }
