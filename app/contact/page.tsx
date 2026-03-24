import "../globals.css";
import Banner from "../components/contact/banner";
import Second from "../components/contact/second";
// import Third from "../components/contact/third";

export const metadata = {
  title: "LeapBridge Consulting – Get in Touch Today",
  description:
    "Contact LeapBridge Consulting to discuss how we can help scale your brand with tailored GTM strategy, sales excellence, and category-specific expertise.",

  openGraph: {
    title: "LeapBridge Consulting – Get in Touch",
    description:
      "Contact LeapBridge Consulting for GTM strategy, sales excellence, and transformation consulting services.",
    url: "https://leapbridgeconsulting.com/contact",
    type: "website",
    siteName: "LeapBridge Consulting",
    images: [
      {
        url: "https://leapbridgeconsulting.com/meta-cover.jpg",
        width: 1200,
        height: 630,
        alt: "LeapBridge Consulting Contact Page",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Contact LeapBridge Consulting",
    description: "Get in touch for strategic consulting support.",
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
      {/* <Third /> */}
    </>
  );
}
