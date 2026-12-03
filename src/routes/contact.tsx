import { createFileRoute } from "@tanstack/react-router";
import { Github, Linkedin, Mail, Send } from "lucide-react";
import { useState, type FormEvent } from "react";

import { Wolverine } from "@/components/site/heroes";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { profile } from "@/content/portfolio";
import { buildMailto, contactSchema } from "@/lib/contact";

const description =
  "Let's team up! Reach Soniya Madugula by email, GitHub or LinkedIn. Every great collaboration starts with a conversation.";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Let's Team Up! — Soniya Madugula" },
      { name: "description", content: description },
      { property: "og:title", content: "Let's Team Up! — Soniya Madugula" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

const channels = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, Icon: Mail },
  { label: "GitHub", value: "github.com/soniya-arch", href: profile.github, Icon: Github },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/soniya-madugula",
    href: profile.linkedin,
    Icon: Linkedin,
  },
] as const;

const fields = ["name", "email", "subject", "message"] as const;
type Field = (typeof fields)[number];

function Contact() {
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [opened, setOpened] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const result = contactSchema.safeParse(Object.fromEntries(data));
    if (!result.success) {
      const next: Partial<Record<Field, string>> = {};
      for (const issue of result.error.issues) {
        const key = fields.find((f) => f === issue.path[0]);
        if (key && !next[key]) next[key] = issue.message;
      }
      setErrors(next);
      setOpened(false);
      return;
    }
    setErrors({});
    setOpened(true);
    window.location.href = buildMailto(profile.email, result.data);
  }

  const inputClass = "border-2 border-border bg-ink/60 text-base focus-visible:border-primary";

  return (
    <>
      <PageHeader
        chapter="Chapter 06"
        title="LET'S TEAM UP!"
        intro="Every great collaboration starts with a conversation. Let's create something extraordinary."
        bubble="Team up, bub?"
        hero={<Wolverine className="anim-bob h-40 sm:h-48" />}
      />

      <div className="mx-auto grid max-w-6xl gap-9 px-5 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <Reveal from="left">
          <ul className="space-y-5">
            {channels.map(({ label, value, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target={href.startsWith("mailto:") ? undefined : "_blank"}
                  rel="noreferrer"
                  className="comic-panel group grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 p-5 transition hover:-translate-y-1 hover:shadow-[8px_8px_0_0_var(--primary),var(--shadow-glow)]"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-sm border-2 border-paper bg-primary text-primary-foreground transition-transform group-hover:-rotate-6">
                    <Icon className="h-6 w-6" />
                  </span>
                  <span className="min-w-0">
                    <span className="comic-label block text-xs text-crimson-glow">{label}</span>
                    <span className="block truncate text-lg text-foreground">{value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal from="right">
          <form onSubmit={onSubmit} noValidate className="comic-panel space-y-5 p-6 sm:p-8">
            <h2 className="font-display text-3xl tracking-wide text-foreground">SEND A SIGNAL</h2>
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name" className="comic-label text-xs">
                  Name
                </Label>
                <Input
                  id="name"
                  name="name"
                  maxLength={100}
                  autoComplete="name"
                  className={inputClass}
                  aria-invalid={Boolean(errors.name)}
                />
                {errors.name ? <p className="text-sm text-destructive">{errors.name}</p> : null}
              </div>
              <div className="space-y-2">
                <Label htmlFor="email" className="comic-label text-xs">
                  Email
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  maxLength={255}
                  autoComplete="email"
                  className={inputClass}
                  aria-invalid={Boolean(errors.email)}
                />
                {errors.email ? <p className="text-sm text-destructive">{errors.email}</p> : null}
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="subject" className="comic-label text-xs">
                Subject
              </Label>
              <Input
                id="subject"
                name="subject"
                maxLength={150}
                className={inputClass}
                aria-invalid={Boolean(errors.subject)}
              />
              {errors.subject ? <p className="text-sm text-destructive">{errors.subject}</p> : null}
            </div>
            <div className="space-y-2">
              <Label htmlFor="message" className="comic-label text-xs">
                Message
              </Label>
              <Textarea
                id="message"
                name="message"
                rows={6}
                maxLength={2000}
                className={inputClass}
                aria-invalid={Boolean(errors.message)}
              />
              {errors.message ? <p className="text-sm text-destructive">{errors.message}</p> : null}
            </div>
            <button type="submit" className="btn-comic">
              <Send className="h-5 w-5" /> Send Message
            </button>
            <p className="text-sm text-muted-foreground" role="status">
              {opened
                ? "Your email app should now be open with the message ready — press send there to deliver it."
                : "Pressing Send opens your email app with this message ready to go to Soniya."}
            </p>
          </form>
        </Reveal>
      </div>
    </>
  );
}
