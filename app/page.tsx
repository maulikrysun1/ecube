import { site, footer } from "@/lib/content";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Products } from "@/components/Products";
import { VideoSection } from "@/components/VideoSection";
import { Hardware } from "@/components/Hardware";
import { Benefits } from "@/components/Benefits";
import { Customers } from "@/components/Customers";
import { Testimonials } from "@/components/Testimonials";
import { Blog } from "@/components/Blog";
import { Footer } from "@/components/Footer";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", name: "eCube", url: site.url, logo: site.logo, parentOrganization: { "@type": "Organization", name: "Rysun Labs Pvt Ltd" }, sameAs: footer.social.map((s) => s.href), telephone: footer.location.phone, email: footer.location.email },
    { "@type": "WebSite", name: "eCube", url: site.url },
  ],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main>
        <Hero />
        <About />
        <Products />
        <VideoSection />
        <Hardware />
        <Benefits />
        <Customers />
        <Testimonials />
        <Blog />
      </main>
      <Footer />
    </>
  );
}
