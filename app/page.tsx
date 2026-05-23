import Navbar from "@/components/Navbar";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Navbar />
      <Header />

      <main className="flex-1 flex items-center justify-center">
        <p className="mt-4 text-gray-600 max-w-xl">
          Manage deliverymen, orders, and system operations with a modern full-stack dashboard built using Next.js, Axios and TailwindCSS.
        </p>
      </main>

      <Footer />
    </div>
  );
}