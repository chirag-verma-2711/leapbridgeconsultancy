import "../globals.css";
import Banner from "../components/testimonials/banner";
import Second from "../components/testimonials/second";
// import Parallax from "../components/testimonials/parallax";
// import ScrumPage from "../components/homepage/ScrumPage";

export const metadata = {
  title: "LeapBridge Consulting – Client Testimonials & Success Stories",
  description:
    "See why consumer-facing brands trust LeapBridge Consulting — real client testimonials highlighting success from GTM strategy, sales excellence, and distribution transformation.",

  openGraph: {
    title: "LeapBridge Consulting – Client Testimonials & Success Stories",
    description:
      "Success stories from brands that grew with LeapBridge’s GTM strategy and sales transformation.",
    url: "https://leapbridgeconsulting.com/testimonials",
    type: "website",
    siteName: "LeapBridge Consulting",
    images: [
      {
        url: "https://leapbridgeconsulting.com/meta-cover.jpg",
        width: 1200,
        height: 630,
        alt: "LeapBridge Consulting Testimonials Open Graph",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Client Testimonials",
    description: "Real feedback from clients who achieved growth.",
    images: [
      "https://leapbridgeconsulting.com/meta-cover.jpg",
    ],
  },
};

export default function Testimoials() {
  return (
    <>
      <Banner />
      <Second />
      {/* <Parallax /> */}
      {/* <ScrumPage /> */}
    </>
  );
}
