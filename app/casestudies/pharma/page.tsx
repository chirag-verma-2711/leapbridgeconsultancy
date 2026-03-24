import "@/app/globals.css";
import Banner from "@/app/components/casestudies/pharma/banner";
import Second from "@/app/components/casestudies/pharma/second";
import Third from "@/app/components/casestudies/pharma/third";
import Fourth from "@/app/components/casestudies/pharma/fourth";
import Fifth from "@/app/components/casestudies/pharma/fifth";
import Last from "@/app/components/casestudies/pharma/last";
import TargetSection from "@/app/components/casestudies/targetsection";
import Button from "@/app/components/casestudies/button";
// import Parallax from "../../components/casestudies/parallax";
// import ScrumPage from "../../components/homepage/ScrumPage";

export const metadata = {
  title: "LeapBridge Consulting – Pharma Case Studies & Results",
  description:
    "Explore LeapBridge Consulting’s pharma-industry case studies — real results, GTM strategy, market access, and growth wins for pharmaceutical brands.",

  openGraph: {
    title: "LeapBridge Consulting – Pharma Case Studies & Growth Wins",
    description:
      "Pharma case studies showcasing GTM strategy, transformation, and measurable business impact.",
    url: "https://leapbridgeconsulting.com/casestudies/pharma",
    type: "article",
    siteName: "LeapBridge Consulting",
    images: [
      {
        url: "https://leapbridgeconsulting.com/meta-cover.jpg",
        width: 1200,
        height: 630,
        alt: "LeapBridge Consulting Pharma Case Studies",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Pharma Case Studies",
    description: "GTM and sales effectiveness experts helping pharma brands grow.",
    images: [
      "https://leapbridgeconsulting.com/meta-cover.jpg",
    ],
  },
};


export default function Pharma() {
  return (
    <>
      <Banner />
      <TargetSection />
      <Second />
      <Third />
      <Fourth />
      <Fifth />
      <div className="container border-1 border-b-black border-dashed mx-auto"></div>
      <Last />
      <Button />
      {/* <Parallax />
      <ScrumPage /> */}
    </>
  );
}
