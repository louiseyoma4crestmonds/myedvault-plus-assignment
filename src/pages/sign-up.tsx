import Router from "next/router";
import { useSession } from "next-auth/react";
import { getPackageByPeriod } from "src/pages/api/pricing";
import { useEffect, useState } from "react";
import Script from "next/script";
import PricingPackage from "@/admin/organisms/Package";

import LandingPageNavArea from "@/admin/molecules/LandingPageComponents/LandingPageNavArea";
import Toggler from "@/admin/molecules/Toggler";
import HomeHeader from "./seoComponent";

function SignUpPage(): JSX.Element {
  const { status } = useSession();
  const [period, setPeriod] = useState("monthly");
  const [pricingPackage, setPricingPackage] = useState([]);

  useEffect(() => {
    getPackageByPeriod(period).then((response: any) => {
      setPricingPackage(response.data.data[0]);
    });
  }, [period]);

  if (status === "authenticated") {
    console.log(setPeriod);
    Router.replace(
      {
        pathname: "/admin-portal/course-manager/all-courses",
      },
      "/admin-portal/course-manager/all-courses"
    );
  } else {
    return (
      <>
        <HomeHeader title="Sign up Page" />
        <div className="w-full">
          <div className="w-full ">
            <LandingPageNavArea showDesktopMenu />
          </div>
          <div className="w-full">
            <Script
              strategy="lazyOnload"
              src="https://embed.tawk.to/6877fdff3606072bf84a2cf9/1j0abgbbv"
            />
            <div className="w-full space-y-12 py-12 px-4">
              <div className="text-center ">
                <div className="text-4xl font-medium">
                  Choose a Sign Up Plan
                </div>
                <div className="text-base font-normal text-black600">
                  Perfect plan that aligns with your budget and goals, designed
                  to maximize value and scalability for your organization.
                </div>
              </div>
              <Toggler selectedPeriodPackages={setPricingPackage} />
              <div className="w-full flex place-content-center">
                <div className="w-full self-center px-28 flex gap-4 phone:px-0 phone:flex-col phone:place-content-center phone:gap-x-0 phone:gap-y-6">
                  {pricingPackage.map((pkg: any) => (
                    <div className="flex-1 phone:flex-none phone:w-full">
                      <PricingPackage
                        name={pkg.name}
                        id={pkg.id}
                        cost={pkg.cost}
                        numberOfUsers={pkg.number_of_users}
                        summary={pkg.summary}
                        period={pkg.period}
                        variant="potrait"
                        showButton
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }
  return (
    <div className="flex place-content-center h-screen">
      <div className="self-center">Loading...</div>
    </div>
  );
}

export default SignUpPage;
