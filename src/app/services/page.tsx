import Services from "@/components/sections/services";
import Footer from "@/components/common/footer";
import Header from "@/components/common/header";

export default function ServicesPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto px-4">
          <section id="services" className="animate-fade-in py-16 md:py-24">
            <Services />
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
