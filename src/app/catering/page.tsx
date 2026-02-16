import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CateringPage from "@/components/CateringPage";

export const metadata: Metadata = {
  title: "Catering | Sushi Kama Bydgoszcz",
  description: "Sushi catering for parties, events and business meetings.",
};

export default function Page() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        <CateringPage />
      </main>
      <Footer />
    </>
  );
}
