import Header from "@/components/common/header";
import Hero from "@/components/sections/hero";
import About from "@/components/sections/about";
import Services from "@/components/sections/services";
import Portfolio from "@/components/sections/portfolio";
import Testimonials from "@/components/sections/testimonials";
import StyleQuiz from "@/components/sections/style-quiz";
import Contact from "@/components/sections/contact";
import Footer from "@/components/common/footer";

export default function Home() {
  const sections = [
    { id: "about", component: <About />, isPage: true },
    { id: "services", component: <Services />, isPage: true },
    { id: "portfolio", component: <Portfolio />, isPage: true },
    { id: "testimonials", component: <Testimonials /> },
    { id: "quiz", component: <StyleQuiz /> },
    { id: "contact", component: <Contact /> },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <div className="container mx-auto px-4">
          {sections.map((section, index) => (
            <section
              key={section.id}
              id={section.id}
              className="animate-fade-in py-16 md:py-24"
              style={{ animationDelay: `${index * 150}ms`, animationFillMode: 'backwards' }}
            >
              {section.component}
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
