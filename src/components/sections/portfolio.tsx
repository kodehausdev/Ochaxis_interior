import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent } from "@/components/ui/card";

export default function Portfolio() {
  const portfolioImages = PlaceHolderImages.filter(img => img.id.startsWith("portfolio-"));

  return (
    <div className="space-y-8 text-center">
      <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
        Featured Projects
      </h2>
      <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
        Explore a selection of our recent work, showcasing our commitment to creating beautiful and functional spaces.
      </p>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {portfolioImages.map((image) => (
          <Card key={image.id} className="group overflow-hidden">
            <CardContent className="relative h-80 w-full p-0">
              <Image
                src={image.imageUrl}
                alt={image.description}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                data-ai-hint={image.imageHint}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-0 left-0 p-4">
                <h3 className="font-headline text-lg font-semibold text-primary-foreground">
                  {image.description}
                </h3>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
