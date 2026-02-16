import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import OrderingFlow from "@/components/OrderingFlow";

export const metadata: Metadata = {
  title: "Zamów online | Sushi Kama Bydgoszcz",
  description: "Zamów sushi z dostawą lub na wynos w Bydgoszczy.",
};

export default function Page() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        <OrderingFlow />
      </main>
      <Footer />
    </>
  );
}

