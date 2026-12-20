import WhyChooseSection from "@/sections/WhyChooseSection";

export const metadata = { title: "Why Work With Us", description: "Discover TejoVik’s practical, collaborative approach to software development and digital product delivery.", alternates: { canonical: "/why-choose-us" } };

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
