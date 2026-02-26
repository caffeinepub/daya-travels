import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Fleet from "./components/Fleet";
import BookingContact from "./components/BookingContact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-dt-black text-foreground font-sans">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Fleet />
        <BookingContact />
      </main>
      <Footer />
    </div>
  );
}
