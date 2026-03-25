import {
  Hero,
  Feature,
  Support,
  CustomersStory,
} from "@/templates/landing-page/sections"

export function LandingPage() {
  return (
    <section className="flex flex-col gap-10 lg:gap-20">
      <Hero />
      <Feature />
      <Support />
      <CustomersStory />
    </section>
  )
}
