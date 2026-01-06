import Header from "./components/layout/Header";
import MainSection from "./components/sections/MainSection";
import Clients from "./components/sections/Clients";
import Technology from "./components/sections/Technology";
import Slogan from "./components/sections/Slogan";
import PersonalCab from "./components/sections/PersonalCab";
import Advantages from "./components/sections/Advantages";
import Review from "@/app/components/sections/Review/Review";
import Map from "@/app/components/sections/Map/Map";
import Registration from "./components/sections/Registration/Registration";
import Footer from "./components/layout/Footer";

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <MainSection />
        <Clients />
        <Technology />
        <Slogan />
        <PersonalCab />
        <Advantages />
        <Review />
        <Map />
        <Registration />
      </main>
      <Footer />
    </>
  );
}
