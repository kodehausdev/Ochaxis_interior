// components/sections/Hero.tsx
import Image from 'next/image';
import Button from '@/components/ui/Button';
import Container from '@/components/layout/Container';

export default function Hero() {
  return (
    <section className="relative h-[90vh] min-h-[700px] overflow-hidden">
      <Image
        src="https://images.unsplash.com/photo-1704428381439-5ed443412617?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxtaW5pbWFsaXN0JTIwbGl2aW5ncm9vbXxlbnwwfHx8fDE3NjgzMjUyNDZ8MA&ixlib=rb-4.1.0&q=80&w=1080"
        alt="A bright and airy living room with minimalist decor"
        fill
        priority
        className="object-cover"
        data-ai-hint="minimalist livingroom"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/5 via-black/20 to-transparent" />
      <div className="relative z-10 flex h-full items-end pb-24">
        <Container>
          <div className="max-w-2xl animate-fade-in text-left">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl font-serif">
              Design That Speaks
            </h1>
            <p className="mt-6 text-lg leading-8 text-neutral-200">
              We create spaces that are not only beautiful but also deeply personal. Explore our world of thoughtful interior design.
            </p>
            <div className="mt-10">
              <Button href="/portfolio" variant="light">
                View Our Work
              </Button>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
