import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { LayoutTemplate, BedDouble, ClipboardCheck } from "lucide-react";
import type { LucideIcon } from "lucide-react";

type Service = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const services: Service[] = [
  {
    icon: LayoutTemplate,
    title: "Space Planning",
    description: "We create functional and harmonious layouts that maximize your space's potential and improve flow.",
  },
  {
    icon: BedDouble,
    title: "Furniture & Decor",
    description: "Our team curates a selection of furniture, lighting, and accessories that align with your style and budget.",
  },
  {
    icon: ClipboardCheck,
    title: "Project Management",
    description: "From concept to completion, we oversee every detail to ensure a seamless and stress-free process.",
  },
];

export default function Services() {
  return (
    <div className="space-y-8 text-center">
      <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
        Our Services
      </h2>
      <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
        We offer a comprehensive range of services to guide you through every phase of the design process.
      </p>
      <div className="grid gap-8 md:grid-cols-3">
        {services.map((service) => (
          <Card key={service.title} className="text-left">
            <CardHeader>
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-secondary">
                <service.icon className="h-6 w-6 text-primary" />
              </div>
              <CardTitle>{service.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>{service.description}</CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
