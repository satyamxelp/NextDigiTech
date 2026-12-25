import "server-only";
import { getSettings } from "./content";

/**
 * Public contact details. Values from Admin → Settings win, then the environment.
 * The published WhatsApp number is used for calls until a separate phone number is given.
 */
export async function getContactDetails() {
  const settings = await getSettings();
  return {
    whatsapp: settings.whatsapp_number,
    phone: settings.phone || process.env.NEXT_PUBLIC_PHONE_NUMBER || settings.whatsapp_number,
    email: settings.contact_email || process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
  };
}
