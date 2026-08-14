import React from "react";
import AppLayout from "src/Candidate/layouts/Course-library/AppLayout";
import ContinueWatching from "src/Candidate/organisms/ContinueWatching";
import { LoginProps } from "src/services/dataTypeDefinition.type";

function Home(props: LoginProps): JSX.Element {
  const { userData } = props;

  return (
    <AppLayout
      userData={userData}
      pageTitle="Video Library"
      title="Video Library"
    >
      <div className="space-y-6 phone:space-y-2">
        <div className=" text-3xl font-bold py-4">Video Library</div>
        <div>
          <ContinueWatching userData={userData} />
        </div>
      </div>
    </AppLayout>
  );
}

export default Home;
