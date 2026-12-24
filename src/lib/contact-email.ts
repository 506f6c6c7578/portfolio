import { CONTACT_FROM_EMAIL, RESEND_API_KEY } from "astro:env/server";
import { Resend } from "resend";
import type { ContactField } from "@/config/contact";
import { site } from "@/config/site";

export async function sendContactEmail({
  name,
  email,
  subject,
  message,
}: Record<ContactField, string>) {
  const { error } = await new Resend(RESEND_API_KEY).emails.send({
    from: CONTACT_FROM_EMAIL,
    to: site.email,
    replyTo: email,
    subject: `[Portfolio] ${subject}`,
    text: `${name} <${email}>\n\n${message}`,
  });
  if (error) console.error("Contact email rejected by Resend", error.name);
  return !error;
}
