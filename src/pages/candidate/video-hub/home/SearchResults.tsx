import React, { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import Router from "next/router";
import AppLayout from "src/Candidate/layouts/Course-library/AppLayout";
import Banner from "src/Candidate/molecules/Banner";
import { updateUserVideoList } from "src/pages/api/videoLibrary";

import { LoginProps } from "src/services/dataTypeDefinition.type";

function SearchResults(props: LoginProps): JSX.Element {
  const { data: session } = useSession();
  const token =
    session?.user?.user?.token?.token?.userData?.data[0]?.token ?? "";
  const email = session?.user.user.token.token.email;
  const { userData } = props;

  const [searchStatus, setSearchStatus] = useState(false);
  const [foundVideos, setFoundVideos] = useState<any>();

  useEffect(() => {
    if (token !== "") {
      try {
        updateUserVideoList(email, token);
      } catch (error) {
        Router.push({ pathname: "/admin-portal/onboarding/sign-in" });
      }
    }
  }, [token]);

  console.log(searchStatus, foundVideos);

  return (
    <AppLayout
      userData={userData}
      pageTitle="Video Library"
      title="Search Results"
    >
      <div className="space-y-6">
        <Banner
          searchActivated={setSearchStatus}
          bannerTitle="Video Library"
          transferFoundSearchResults={setFoundVideos}
          usersGroup={""}
          searchBoxPlaceholder="Search for a video"
          searchBoxEndpointUrl="/video-library/search-video/title"
        />

        <div>
          <div>
            <div className="space-y-8">
              <div className="phone:text-2xl phone:font-bold font-medium text-4xl ">
                Search Results
              </div>
              {/* <VidSearchResult foundVideos={foundVideos} /> */}
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}

export default SearchResults;
