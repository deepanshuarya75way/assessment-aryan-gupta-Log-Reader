import { features } from "@/lib/features";
import FeatureCard from "./FeatureCard";

export default function FeatureCarousel() {
  return (
    <section className="bg-black px-6 py-16">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {features.map((feature) => (
          <FeatureCard key={feature.title} {...feature} />
        ))}
      </div>
    </section>
  );
}
