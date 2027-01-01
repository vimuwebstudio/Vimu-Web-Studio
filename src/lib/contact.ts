import { readContent } from "./supabase";

export const defaultContact = { whatsapp: "94770000000", email: "hello@vimuwebstudio.com", location: "Working with businesses across Sri Lanka" };

// wa.me needs the country code and digits only: 077 123 4567 -> 94771234567
export const cleanNumber = (value: string) => value.replace(/\D/g, "").replace(/^0(?=\d{9}$)/, "94");

export async function getContact(): Promise<typeof defaultContact> {
  const saved = await readContent().catch(() => null);
  return { ...defaultContact, ...(saved?.contact as Partial<typeof defaultContact> | undefined) };
}
