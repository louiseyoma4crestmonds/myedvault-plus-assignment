import React from "react";
import { useSession } from "next-auth/react";
import Router from "next/router";
import PageTitle from "@/admin/atoms/PageTitle";
import ResetPassword from "src/Candidate/molecules/ResetPassword";
import HomeHeader from "./seoComponent";

function ResetPasswordMain(): JSX.Element {
  const { status } = useSession();

  if (status === "authenticated") {
    Router.push("/dashboard");
  } else {
    return (
      <>
        <HomeHeader title="Reset Password" />
        <div>
          <PageTitle title="Reset Password" />
          <ResetPassword />
        </div>
      </>
    );
  }

  return (
    <div className="flex w-full h-screen justify-center items-center">
      Loading...
    </div>
  );
}

export default ResetPasswordMain;
