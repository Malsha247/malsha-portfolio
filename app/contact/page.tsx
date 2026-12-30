import type { Metadata } from "next";
import ContactSection from "@/components/ContactSection";
import PageShell from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Malsha Prabhasara for software development and QA engineering opportunities.",
};

export default function ContactPage() {
  return (
    <PageShell backHref="/">
      <div className="animate-enter">
        <ContactSection />
      </div>
    </PageShell>
  );
}
