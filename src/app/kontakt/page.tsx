import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactPage from "@/components/ContactPage";

export const metadata: Metadata = {
  title: "Contact | Sushi Kama Bydgoszcz",
  description: "Get in touch: address, phone number and opening hours.",
};

export default function Page() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        <ContactPage />
      </main>
      <Footer />
    </>
  );
}
