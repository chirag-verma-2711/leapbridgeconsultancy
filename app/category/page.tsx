import "../globals.css";
import Banner from "../components/category/banner";
import Parallax from "../components/category/parallax";
import Second from "../components/category/second";
import ScrumPage from "../components/homepage/ScrumPage";
import Third from "../components/category/third";

export const metadata = {
  title: "LeapBridge Consulting – Consumer-Category Expertise & GTM",
  description:
    "Explore LeapBridge Consulting’s deep expertise across home-care, foods, pharma/OTC and retail channels — helping consumer brands scale with category-specific GTM strategies.",

  openGraph: {
    title: "LeapBridge Consulting – Consumer Category Expertise",
    description:
      "Explore LeapBridge’s expertise across FMCG, Food, Home Care, OTC and Pharma product categories.",
    url: "https://leapbridgeconsulting.com/category",
    type: "website",
    siteName: "LeapBridge Consulting",
    images: [
      {
        url: "https://leapbridgeconsulting.com/meta-cover.jpg",
        width: 1200,
        height: 630,
        alt: "LeapBridge Category Expertise",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Consumer Category Expertise",
    description:
      "Deep experience across FMCG, food, home care, OTC and consumer sectors.",
    images: [
      "https://leapbridgeconsulting.com/meta-cover.jpg",
    ],
  },
};


export default function Category() {
  return (
    <>
      <Banner />
      <Second />
      <Third />
      <Parallax />
      <ScrumPage />
    </>
  );
}
