import { Code2, Mail, NotebookPen } from "lucide-react"

import { Container, SectionHeading } from "@/components/site/primitives"
import { Reveal, Stagger, StaggerItem } from "@/components/site/reveal"
import { CalliAppPreview } from "@/components/site/calli-app-preview"

const apps = [
  {
    icon: NotebookPen,
    name: "Notes",
    src: "/previews/calli-notes.webp",
    width: 1840,
    height: 1080,
    description:
      "Calli Notes with a searchable sidebar and an open Thursday errands note.",
    caption: "Search your notes and pick up where you left off.",
  },
  {
    icon: Mail,
    name: "Mail",
    src: "/previews/calli-mail.webp",
    width: 2000,
    height: 1120,
    description:
      "Calli Mail showing an inbox and an open message about a draft review.",
    caption: "Browse mailboxes and read messages side by side.",
  },
  {
    icon: Code2,
    name: "Editor",
    src: "/previews/calli-editor.webp",
    width: 1840,
    height: 1080,
    description:
      "Calli Editor with a project tree, three file tabs, and a Rust source file open.",
    caption: "Move between project files in a tabbed workspace.",
  },
]

function Platform() {
  return (
    <section
      id="experience"
      className="relative border-t border-border/60 py-24 sm:py-28"
    >
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Meet Calli"
            title="A familiar place to work."
            description="Calli is the desktop we’re designing for EuryOS. Explore the design previews for Notes, Mail, and Editor."
          />
        </Reveal>
        <Stagger className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {apps.map((app) => (
            <StaggerItem key={app.name}>
              <figure>
                <CalliAppPreview
                  name={app.name}
                  src={app.src}
                  width={app.width}
                  height={app.height}
                  description={app.description}
                />
                <figcaption className="mt-4">
                  <div className="flex items-center gap-2 text-sm font-medium">
                    <app.icon
                      aria-hidden="true"
                      className="size-4 text-muted-foreground"
                    />
                    {app.name}
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {app.caption}
                  </p>
                </figcaption>
              </figure>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  )
}

export { Platform }
