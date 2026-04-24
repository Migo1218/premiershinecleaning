import Hero        from "@/components/Hero";
import Stats       from "@/components/Stats";
import Services    from "@/components/Services";
import WhyUs       from "@/components/WhyUs";
import Areas       from "@/components/Areas";
import Testimonial from "@/components/Testimonial";
import CtaBanner   from "@/components/CtaBanner";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Premier Shine Cleaning Services",
  description: "White-glove residential and commercial cleaning services across the Greater Toronto Area.",
  url: "https://www.premiershinecleaningservices.ca",
  telephone: "+16479858848",
  email: "info@premiershinecleaningservices.ca",
  areaServed: ["Toronto","Vaughan","Oakville","Mississauga","Markham","Brampton","Ajax","Pickering","Richmond Hill","GTA"],
  serviceType: ["Luxury Residential Cleaning","Commercial Cleaning","Move-in Move-out Cleaning","Post-Construction Cleaning","Airbnb Cleaning","Deep Cleaning"],
  aggregateRating: { "@type": "AggregateRating", ratingValue: "5", reviewCount: "500" },
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero />
      <Stats />
      <Services />
      <WhyUs />
      <Areas />
      <Testimonial />
      <CtaBanner />
    </>
  );
}
