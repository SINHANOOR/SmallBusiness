import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Award, Shield, Truck } from "lucide-react";

const highlights = [
  {
    icon: Award,
    title: "Premium Quality",
    description: "Handcrafted from the finest Italian leather with meticulous attention to detail"
  },
  {
    icon: Shield,
    title: "2-Year Warranty",
    description: "We stand behind our craftsmanship with a comprehensive warranty"
  },
  {
    icon: Truck,
    title: "Free Shipping",
    description: "Complimentary worldwide shipping on all orders"
  }
];

export default function ProductHighlights() {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12" data-testid="text-highlights-title">
          Why Choose BeltCraft
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {highlights.map((highlight, index) => (
            <Card key={index} data-testid={`card-highlight-${index}`}>
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <highlight.icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-xl">{highlight.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{highlight.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
