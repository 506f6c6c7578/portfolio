export const contactLimits = {
  name: { min: 2, max: 80 },
  email: { min: 6, max: 254 },
  subject: { min: 3, max: 120 },
  message: { min: 20, max: 4000 },
} as const;

export type ContactField = keyof typeof contactLimits;

export const captchaOrigin = "https://challenges.cloudflare.com";

export const captchaField = "captchaToken";
