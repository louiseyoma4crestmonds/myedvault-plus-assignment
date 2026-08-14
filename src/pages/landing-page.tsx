import LandingPageBackground from "@/admin/molecules/LandingPageComponents/LandingPageBackground";
import HomeHeader from "./seoComponent";

function LandingPage(): JSX.Element {
  return (
    <>
      <HomeHeader title="Home Page" />
      <div className="overflow-x-hidden">
        <LandingPageBackground />
      </div>
    </>
  );
}

export default LandingPage;
