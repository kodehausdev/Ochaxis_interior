import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const testimonials = [
  {
    quote: "Ochaxis transformed our house into a home. Their attention to detail and understanding of our vision was exceptional. We couldn't be happier with the result.",
    name: "Alex & Jordan Smith",
    avatar: "AS",
    project: "Full Home Renovation",
  },
  {
    quote: "The team at Ochaxis is not only incredibly talented but also a joy to work with. They made the entire design process feel effortless and exciting.",
    name: "Samantha Carter",
    avatar: "SC",
    project: "Living Room & Kitchen Design",
  },
  {
    quote: "Their design sense is impeccable. They managed to create a space that is both beautiful and highly functional for our busy family. Highly recommended!",
    name: "The Williams Family",
    avatar: "WF",
    project: "Family Home Interior",
  },
];

export default function Testimonials() {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Words from Our Clients
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
          We are proud to have created spaces that our clients love. Here's what they have to say.
        </p>
      </div>
      <Carousel
        opts={{
          align: "start",
          loop: true,
        }}
        className="w-full"
      >
        <CarouselContent>
          {testimonials.map((testimonial, index) => (
            <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
              <div className="p-1">
                <Card className="h-full">
                  <CardContent className="flex h-full flex-col justify-between p-6">
                    <blockquote className="text-lg italic text-foreground">
                      “{testimonial.quote}”
                    </blockquote>
                    <div className="mt-6 flex items-center">
                      <Avatar>
                        <AvatarFallback>{testimonial.avatar}</AvatarFallback>
                      </Avatar>
                      <div className="ml-4">
                        <p className="font-semibold">{testimonial.name}</p>
                        <p className="text-sm text-muted-foreground">{testimonial.project}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  );
}
