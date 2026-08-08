import Hero from "@/components/hero/Hero";
import FeatureCorousel from "@/components/description/FeatureCorousel";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-black font-sans">
      <Hero className="h-[600px]" />
      <FeatureCorousel />
    </div>
  );
}
