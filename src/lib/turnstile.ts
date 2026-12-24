import { TURNSTILE_SECRET_KEY } from "astro:env/server";
import { z } from "astro/zod";
import { captchaOrigin } from "@/config/contact";

const verificationUrl = `${captchaOrigin}/turnstile/v0/siteverify`;

const verificationSchema = z.object({
  success: z.boolean(),
  "error-codes": z.array(z.string()).default([]),
});

export async function verifyCaptcha(token: string) {
  try {
    const response = await fetch(verificationUrl, {
      method: "POST",
      body: new URLSearchParams({ secret: TURNSTILE_SECRET_KEY, response: token }),
      signal: AbortSignal.timeout(5000),
    });
    const { success, "error-codes": errorCodes } = verificationSchema.parse(await response.json());
    if (!success) console.warn("Turnstile verification rejected", errorCodes);
    return success;
  } catch (error) {
    console.error("Turnstile verification unavailable", error instanceof Error ? error.name : "");
    return false;
  }
}
