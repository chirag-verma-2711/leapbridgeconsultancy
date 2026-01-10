import MainBanner from "./components/homepage/MainBanner";
// import MainBanner_old from "./components/homepage/MainBanner-old";
// import ServicesMap from "./components/homepage/ServicesMap";
import ClientList from "./components/homepage/ClientList";

import ProblemSolv from "./components/homepage/ProblemSolv";
import GreatResult from "./components/homepage/GreatResult";
import ScrumPage from "./components/homepage/ScrumPage";
// import ConsultationCTA from "./components/homepage/ConsultationCTA";
// import GoodInsights from "./components/homepage/GoodInsights";
import "./globals.css";
import Aboutus from "./components/homepage/Aboutus";
import Grid from "./components/homepage/grid";
import Second from "./components/homepage/Second";
import Testimoials from "./components/homepage/Testimonials";
import SplashScreen from "./components/SplashScreen";


export const metadata = {
  title: "LeapBridge Consulting | GTM Strategy & Sales Excellence",
  description:
    "LeapBridge Consulting helps consumer brands grow with GTM strategy, sales excellence, distribution redesign, and data-driven execution for lasting, scalable results.",
  openGraph: {
    title: "LeapBridge Consulting – GTM Transformation & Sales Excellence",
    description:
      "We help consumer-facing brands scale through GTM strategy, sales excellence, distribution redesign, and execution-driven transformation.",
    url: "https://leapbridgeconsulting.com/",
    type: "website",
    siteName: "LeapBridge Consulting",
    images: [
      {
        url: "https://leapbridgeconsulting.com/meta-cover.jpg",
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "LeapBridge Consulting",
    description:
      "GTM strategy, sales excellence, and business transformation for consumer brands.",
    images: [
      "https://leapbridgeconsulting.com/meta-cover.jpg",
    ],
  },
};


export default function Home() {
  return (
    <>
      <MainBanner />
      <Aboutus />
      <Second />
      <ClientList />
      <Grid />
      <div className="container mx-auto border-b border border-[#787878] border-dashed"></div>
      <ProblemSolv />
      <GreatResult />
      <Testimoials />
      <ScrumPage />
      <div className="relative">
        <SplashScreen />
      </div>
    </>
  );
}
