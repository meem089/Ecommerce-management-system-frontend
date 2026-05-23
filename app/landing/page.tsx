import Navbar from "@/components/Navbar";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <Header />

      <main className="flex-1 flex flex-col items-center justify-center gap-4 bg-gray-50">
        <h1 className="text-3xl font-bold text-gray-800">
          Welcome to Landing Page
        </h1>
      </main>

      <Footer />
    </div>
  );
}