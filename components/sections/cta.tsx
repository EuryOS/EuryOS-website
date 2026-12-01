import { Button } from "@/components/ui/button"
import { Container } from "@/components/site/primitives"
import { Reveal } from "@/components/site/reveal"
import { MarkGlyph } from "@/components/site/logo"
import { TallySignupButton } from "@/components/site/tally-signup"

function CTA() {
  return (
    <section
      id="contact"
      className="relative border-t border-border/60 bg-background py-20 sm:py-28"
    >
      <Container>
        <div className="relative overflow-hidden rounded-3xl border border-primary/25 bg-tint-surface px-6 py-16 text-center text-tint-ink sm:px-16 sm:py-20">
          <MarkGlyph className="pointer-events-none absolute -right-6 -bottom-10 size-48 text-primary/10" />

          <Reveal className="relative mx-auto flex max-w-2xl flex-col items-center">
            <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
              Help shape what comes next.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-pretty text-tint-ink/85 sm:text-lg">
              Join the early-access list for updates as EuryOS develops. The
              interface and compatibility plans are still taking shape.
            </p>

            <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row">
              <TallySignupButton
                size="lg"
                className="h-11 rounded-full px-5 text-[0.95rem]"
              >
                Join the preview list
              </TallySignupButton>
              <Button
                asChild
                size="lg"
                variant="secondary"
                className="h-11 rounded-full px-5 text-[0.95rem]"
              >
                <a href="/privacy/">Privacy notice</a>
              </Button>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}

export { CTA }
