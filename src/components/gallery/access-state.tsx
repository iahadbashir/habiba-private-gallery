import { getWhatsAppSupportUrl } from "@/config/support";
import { ActionLink } from "@/components/ui/button";

const accessStateContent = {
  blocked: {
    title: "This private link is already in use",
    message:
      "This gallery is registered to another approved browser or device. Please contact Habiba Salon for help with access.",
  },
  expired: {
    title: "Gallery access has expired",
    message:
      "The private viewing period has ended. If you still need access, Habiba Salon can review the gallery status.",
  },
  revoked: {
    title: "Gallery access is closed",
    message:
      "Access to this gallery has been closed by the salon. Please contact Habiba Salon for assistance.",
  },
  unavailable: {
    title: "Gallery unavailable",
    message:
      "This private gallery cannot currently be opened. Please contact Habiba Salon if you believe you should have access.",
  },
};

export type AccessStateName = keyof typeof accessStateContent;

export function AccessState({ state }: { state: AccessStateName }) {
  const content = accessStateContent[state];

  return (
    <main className="flex min-h-dvh items-center bg-page px-5 py-12">
      <section className="mx-auto w-full max-w-lg rounded-lg border border-border bg-surface p-6 shadow-sm sm:p-8">
        <p className="text-sm font-medium text-accent">Habiba Private Gallery</p>
        <h1 className="mt-5 text-2xl font-semibold text-primary">
          {content.title}
        </h1>
        <p className="mt-4 text-sm leading-6 text-muted">{content.message}</p>
        <div className="mt-6">
          <ActionLink href={getWhatsAppSupportUrl()} variant="primary">
            Contact support on WhatsApp
          </ActionLink>
        </div>
      </section>
    </main>
  );
}
