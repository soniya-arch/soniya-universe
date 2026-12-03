import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please tell me your name").max(100),
  email: z.string().trim().email("That email doesn't look right").max(255),
  subject: z.string().trim().min(1, "Add a subject").max(150),
  message: z.string().trim().min(1, "Write a message").max(2000),
});

export type ContactMessage = z.infer<typeof contactSchema>;

/** Builds the link that opens the visitor's email app with their message ready to send. */
export function buildMailto(to: string, msg: ContactMessage): string {
  const body = `${msg.message}\n\n— ${msg.name} (${msg.email})`;
  return `mailto:${to}?subject=${encodeURIComponent(msg.subject)}&body=${encodeURIComponent(body)}`;
}
