import "../globals.css";
import Banner from "../components/about/banner";
import Second from "../components/about/second";
import Third from "../components/about/third";
import Fourth from "../components/about/fourth";
import Fifth from "../components/about/fifth";
import Sixth from "../components/about/sixth";
import Parallax from "../components/about/parallax";
import ScrumPage from "../components/homepage/ScrumPage";


export const metadata = {
  title: "LeapBridge Consulting – Growth & Transformation Advisors",
  description:
    "LeapBridge Consulting is a boutique advisory firm helping consumer-facing brands scale via GTM strategy, sales excellence, and execution-driven transformation.",

  openGraph: {
    title: "About LeapBridge Consulting – Growth & Transformation Advisors",
    description:
      "Learn about LeapBridge Consulting’s mission, leadership experience, and consulting expertise.",
    url: "https://leapbridgeconsulting.com/about",
    type: "website",
    siteName: "LeapBridge Consulting",
    images: [
      {
        url: "https://leapbridgeconsulting.com/meta-cover.jpg",
        width: 1200,
        height: 630,
        alt: "LeapBridge Consulting Open Graph Image",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "LeapBridge Consulting – Growth & Transformation Advisors",
    description:
      "Learn about LeapBridge Consulting’s mission, leadership experience, and consulting expertise.",
    images: [
      "https://leapbridgeconsulting.com/meta-cover.jpg",
    ],
  },
};

export default function About() {
  return (
    <>
      <Banner />
      <Second />
      <Third />
      <Fourth />
      <Fifth />
      <Sixth />
      <Parallax />
      <ScrumPage />
    </>
  );
}
