import Portfolio from "@/components/sections/portfolio";
import Footer from "@/components/common/footer";
import Header from "@/components/common/header";

export default function PortfolioPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto px-4">
          <section id="portfolio" className="animate-fade-in py-16 md:py-24">
            <Portfolio />
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
