import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MenuPage from "@/components/MenuPage";

export const metadata: Metadata = {
  title: "Menu | Sushi Kama Bydgoszcz",
  description: "Our menu: sushi sets, soups, main dishes and more.",
};

export default function Page() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        <MenuPage />
      </main>
      <Footer />
    </>
  );
}
