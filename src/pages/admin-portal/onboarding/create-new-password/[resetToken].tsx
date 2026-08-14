import Router, { useRouter } from "next/router";
import Script from "next/script";
import { useSession } from "next-auth/react";
import CreateNewPasswordAdminBackground from "@/admin/molecules/CreateNewPasswordAdminBackground";
import { useEffect, useState } from "react";
import { validatePasswordResetToken } from "src/pages/api/user";
import EnrollmentPageStructure from "src/Candidate/molecules/EnrolementPageStructure";
import PageTitle from "@/admin/atoms/PageTitle";
import AuthenticationModal from "src/Candidate/molecules/AuthenticationModal";
import { tawkLink } from "src/services/connection";

function CreateNewPasswordAdmin(): JSX.Element {
  const { status } = useSession();
  const router = useRouter();
  const resetToken = router.query.resetToken;
  const [tokenIsValid, setTokenIsValid] = useState<boolean>();

  useEffect(() => {
    if (resetToken !== undefined && tokenIsValid === undefined) {
      validatePasswordResetToken(resetToken).then((res) => {
        if (res.status === 200) {
          if (res.data.token_validity === "valid") {
            setTokenIsValid(true);
          } else {
            setTokenIsValid(false);
          }
        } else {
          setTokenIsValid(false);
        }
      });
    }
  });

  console.log("status", status);

  return (
    <div>
      <Script strategy="lazyOnload" src={tawkLink} />
      {tokenIsValid ? (
        <CreateNewPasswordAdminBackground token={resetToken} />
      ) : tokenIsValid === false ? (
        <div className="px-24">
          <PageTitle title="Account Recovery" />
          <EnrollmentPageStructure
            pageTitle="Account Recovery"
            summary="Invalid Password Reset Token Detected"
          >
            <div>
              <AuthenticationModal
                topHeading="Warning"
                closeModal={() => {
                  // setShowModal(false);
                  Router.push({
                    pathname: "/admin-portal/onboarding/forgot-password",
                  });
                }}
                buttonAction={() => {}}
              >
                <div className="pt-4 pb-10">
                  Sorry!! We could not validate your password reset token.
                  Please close this modal and try again
                </div>
              </AuthenticationModal>
            </div>
          </EnrollmentPageStructure>
        </div>
      ) : (
        <div className="flex place-content-center h-screen">
          <div className="self-center">Loading...</div>
        </div>
      )}
    </div>
  );
}

export default CreateNewPasswordAdmin;
