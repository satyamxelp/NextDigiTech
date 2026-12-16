/*
 * Paste your Meta Pixel ID (digits only, from Meta Events Manager) between the quotes. It is not a secret.
 * The Pixel loads only after a visitor accepts the cookie banner.
 */
const PIXEL_ID = "";

export const META_PIXEL_ID = (process.env.NEXT_PUBLIC_META_PIXEL_ID || PIXEL_ID).replace(/\D/g, "");
