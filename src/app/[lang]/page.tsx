import { Hero } from "@/components/sections/Hero";
import { Story } from "@/components/sections/Story";
import { Menu } from "@/components/sections/Menu";
import { Gallery } from "@/components/sections/Gallery";
import { Testimonials } from "@/components/sections/Testimonials";
import { Location } from "@/components/sections/Location";
import { Reservation } from "@/components/sections/Reservation";

export default function Home() {
  return (
    <>
      <Hero />
      <Story />
      <Menu />
      <Gallery />
      <Testimonials />
      <Location />
      <Reservation />
    </>
  );
}
