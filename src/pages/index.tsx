import { CTA } from "@/components/cta";
import { CustomersStory } from "@/components/customers";
import { Feature } from "@/components/feature";
import { Hero } from "@/components/hero";
import { Support } from "@/components/support";

export default function Home() {
  return (
    <section className="flex flex-col">
      <Hero />
      <Feature />
      <Support />
      <CustomersStory />
      <CTA />
    </section>
  );
}
