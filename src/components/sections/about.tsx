import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent } from "@/components/ui/card";

export default function About() {
  const aboutImage = PlaceHolderImages.find(img => img.id === "about-us");

  return (
    <div className="grid gap-12 md:grid-cols-2 lg:gap-20">
      <div className="flex flex-col justify-center space-y-4">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Our Design Philosophy
        </h2>
        <p className="text-lg text-muted-foreground">
          Ochaxis was founded on the principle that a well-designed space can elevate everyday life. We approach each project with a commitment to understanding our clients' needs and aspirations, translating them into harmonious and functional environments.
        </p>
        <p className="text-lg text-muted-foreground">
          Our aesthetic is one of quiet luxury, blending modern sensibilities with timeless materials. We prioritize quality, craftsmanship, and a deep respect for the architectural integrity of a space.
        </p>
      </div>
      <div className="flex items-center justify-center">
        {aboutImage && (
          <Card className="overflow-hidden">
            <CardContent className="p-0">
            <Image
              src={aboutImage.imageUrl}
              alt={aboutImage.description}
              width={600}
              height={750}
              className="h-full w-full object-cover"
              data-ai-hint={aboutImage.imageHint}
            />
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
