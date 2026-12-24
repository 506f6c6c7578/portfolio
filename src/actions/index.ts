import { ActionError, defineAction } from "astro:actions";
import { z } from "astro/zod";
import { captchaField, contactLimits, type ContactField } from "@/config/contact";
import { sendContactEmail } from "@/lib/contact-email";
import { verifyCaptcha } from "@/lib/turnstile";

const text = (field: ContactField) =>
  z.string().trim().min(contactLimits[field].min).max(contactLimits[field].max);

const singleLineText = (field: ContactField) => text(field).regex(/^\P{Cc}*$/u);

export const server = {
  contact: defineAction({
    accept: "form",
    input: z.object({
      name: singleLineText("name"),
      email: singleLineText("email").pipe(z.email()),
      subject: singleLineText("subject"),
      message: text("message"),
      [captchaField]: z.string().min(1).max(2048),
    }),
    handler: async ({ [captchaField]: captchaToken, ...message }) => {
      if (!(await verifyCaptcha(captchaToken))) {
        throw new ActionError({ code: "FORBIDDEN" });
      }
      if (!(await sendContactEmail(message))) {
        throw new ActionError({ code: "BAD_GATEWAY" });
      }
    },
  }),
};
