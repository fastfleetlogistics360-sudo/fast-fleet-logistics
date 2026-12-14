export const PROFESSIONAL_SERVICE_CATEGORIES = [
  "Home repairs", "Cleaning & property care", "Beauty & fashion", "Events & creative",
  "Tech & digital", "Professional & business", "Learning & wellbeing", "Auto services"
] as const;

export const PROFESSIONAL_SERVICE_MONTHLY_FEE_NGN = 5000;
export const PROFESSIONAL_SERVICE_TRIAL_DAYS = 30;

export function professionalServiceSlug(name: string) {
  const base = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 72);
  return base || "service";
}

export function professionalServiceWhatsApp(value: string) {
  const digits = value.replace(/\D/g, "");
  return digits ? `https://wa.me/${digits.startsWith("0") ? `234${digits.slice(1)}` : digits}` : null;
}
