import WhyChooseSection from "@/sections/WhyChooseSection";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata(
  "Why Work With TejoVik",
  "Discover TejoVik’s practical, collaborative approach to software development and digital product delivery.",
  "/why-choose-us",
);

export default function WhyUsPage() {
  return (
    <>
      {/* <Navbar /> */}
      <main>
        <WhyChooseSection />
      </main>
      {/* <Footer /> */}
    </>
  );
}
