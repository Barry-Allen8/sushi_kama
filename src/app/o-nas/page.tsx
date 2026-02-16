import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AboutPage from "@/components/AboutPage";

export const metadata: Metadata = {
  title: "About Us | Sushi Kama Bydgoszcz",
  description: "Learn the story of Sushi Kama restaurant in Bydgoszcz.",
};

export default function Page() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        <AboutPage />
      </main>
      <Footer />
    </>
  );
}
