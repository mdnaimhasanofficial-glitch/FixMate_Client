import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import WhatsAppButton from "@/components/shared/WhatsAppButton";
import HelpWidget from "@/components/shared/HelpWidget";

// Every public page gets the navbar, the footer and the floating buttons
export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      {/* Bottom right: AI help chat above the WhatsApp chat button */}
      <HelpWidget />
      <WhatsAppButton />
    </>
  );
}
