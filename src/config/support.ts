const SUPPORT_PHONE_NUMBER = "";

const SUPPORT_MESSAGE =
  "Assalam-o-Alaikum, I need help accessing my private gallery.";

export function getWhatsAppSupportUrl(): string {
  const encodedMessage = encodeURIComponent(SUPPORT_MESSAGE);

  if (!SUPPORT_PHONE_NUMBER) {
    return `https://wa.me/?text=${encodedMessage}`;
  }

  return `https://wa.me/${SUPPORT_PHONE_NUMBER}?text=${encodedMessage}`;
}
