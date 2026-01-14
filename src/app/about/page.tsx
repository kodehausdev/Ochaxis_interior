import About from "@/components/sections/about";
import Footer from "@/components/common/footer";
import Header from "@/components/common/header";

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto px-4">
          <section id="about" className="animate-fade-in py-16 md:py-24">
            <About />
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
