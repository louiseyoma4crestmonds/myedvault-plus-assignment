import React, { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import Router, { useRouter } from "next/router";
import Image from "next/image";

import { getSessionDetails } from "src/pages/api/user";
import AppLayout from "src/Candidate/layouts/Course-library/AppLayout";
import Banner from "src/Candidate/molecules/Banner";
import Button from "src/Candidate/atoms/Button";
import ButtonText from "src/Candidate/atoms/Icons/ButtonText";
import CrestAgileInput from "@/admin/atoms/CrestAgileInput";
import Modal from "src/Candidate/molecules/Modal";
import { makeReservation, getCountries } from "../../api/events/candidate";
import { LoginProps } from "../../../services/dataTypeDefinition.type";
import boxedRightTick from "../../../../public/images/tick-square.svg";

function RegisterEvent(props: LoginProps): JSX.Element {
  const router = useRouter();
  const { data: session } = useSession();
  const [token, setToken] = useState<string>("");
  const { status } = useSession();
  const userEmail = session?.user.user.token.token.email;
  const { userData } = props;

  // Form Data
  const [country, setCountry] = useState<string>();
  const [countryCode, setCountryCode] = useState<any>();
  const countries: any[] = [];
  const [crestCountries, setCrestCountries] = useState<any[]>([]);
  const [phoneNumber, setPhoneNumber] = useState<string>();

  const [registrationSuccessful, setRegistrationSuccessful] =
    useState<boolean>(false);

  useEffect(() => {
    if (token === "") {
      getSessionDetails().then((response: any) => {
        setToken(response?.user.user.token.token.userData.data[0].token);
      });
    }
  });

  useEffect(() => {
    if (status === "unauthenticated") {
      Router.replace("/admin-portal/onboarding/sign-in");
      console.log(setCrestCountries, phoneNumber);
    }
  }, [status]);

  useEffect(() => {
    if (router.query.reserved === "true") {
      router.push({
        pathname: "/candidate/events/eventDescription",
        query: { eventId: router.query.eventId, reserved: true },
      });
    }
  });

  useEffect(() => {
    if (crestCountries.length < 1) {
      getCountries().then((res) => {
        setCrestCountries(res.data);
      });
    }
  });

  useEffect(() => {
    if (countries.length < 1) {
      for (let i = 0; i < crestCountries.length; i += 1) {
        countries.push(crestCountries[i].country);
      }
    }
  });

  useEffect(() => {
    for (let i = 0; i < crestCountries.length; i += 1) {
      if (crestCountries[i].country === country) {
        setCountryCode(crestCountries[i].phone_code);
      }
    }
  });

  const handleSubmit = async (event: any) => {
    event.preventDefault();

    if (token !== "") {
      makeReservation(router.query.eventId, token).then((response) => {
        if (response.data.code === 201) {
          setRegistrationSuccessful(true);
          setTimeout(() => {
            router.replace({
              pathname: "/candidate/events/eventDescription",
              query: { eventId: router.query.eventId, reserved: true },
            });
          }, 1000);
        }
      });
    }
  };

  if (router.query.reserved === "true") {
    router.replace({
      pathname: "/candidate/events/eventDescription",
      query: { eventId: router.query.eventId, reserved: true },
    });
  } else {
    return (
      <AppLayout
        userData={userData}
        pageTitle="Register for Event"
        title="Event Resgistration"
      >
        <div className="space-y-6">
          <Banner
            searchActivated={() => {}}
            bannerTitle="Register for Event"
            transferFoundSearchResults={() => {}}
            usersGroup={""}
            searchBoxPlaceholder="Search for an event"
            hideSearchBox
            searchBoxEndpointUrl="/video-library/search-video/title"
          />
          <form
            onSubmit={handleSubmit}
            className="bg-crest-white px-4 rounded-t"
          >
            <div className="w-full pb-12 rounded rounded-t space-y-8">
              <div className="py-4 space-y-4">
                <CrestAgileInput
                  variant="email"
                  label="Email Address"
                  width="full"
                  value={userEmail}
                  placeholder={userEmail}
                  getInputedValue={() => {}}
                />
                <div className="">
                  <CrestAgileInput
                    id="enrollment_country"
                    label="Country"
                    required
                    showSearch
                    value={country}
                    placeholder="Select Country"
                    width="full"
                    variant="select"
                    selectOptions={countries}
                    getInputedValue={setCountry}
                  />
                </div>

                <CrestAgileInput
                  variant="phone"
                  label="Phone Number"
                  countryCode={countryCode !== undefined ? countryCode : "44"}
                  width="full"
                  required
                  getInputedValue={setPhoneNumber}
                />
                <CrestAgileInput
                  variant="text"
                  label="First Name"
                  width="full"
                  value={userData?.data[0].user.first_name}
                  placeholder={userData?.data[0].user.first_name}
                  getInputedValue={() => {}}
                />
                <CrestAgileInput
                  variant="text"
                  label="Last Name"
                  width="full"
                  value={userData?.data[0].user.last_name}
                  placeholder={userData?.data[0].user.last_name}
                  getInputedValue={() => {}}
                />
              </div>
              {/*
                <div>
                  <div className="font-medium text-base">
                    Notifications Permission
                  </div>
                  <div className="text-black600">
                    CrestAgile will use the information you provide on this form
                    to be in touch with you and to provide updates and
                    marketing. We will not share or sell your personal
                    information. You can unsubscribe anytime by clicking the
                    unsubscribe link in the footer of our emails, or by replying
                    to our emails and asking to be unsubscribed. For more
                    information, please read our privacy policy.
                  </div>
                </div>
                
                <div
                  className="flex gap-x-2 text-sm text-black800 pb-8"
                  onClick={() => {
                    setEmailConsent(!emailConsent);
                  }}
                  role="button"
                  tabIndex={0}
                  onKeyDown={() => {
                    setEmailConsent(!emailConsent);
                  }}
                >
                  <CheckBox
                    checked={emailConsent}
                    state="default"
                    getCheckedElement={() => {}}
                  />
                  <div className="self-center">
                    I consent to receiving e-mails from CrestAgile
                  </div>
                </div>
                */}
              <div className="w-full fixed bottom-0 left-0 right-0 p-4 bg-white shadow-md">
                <div>
                  <button type="submit" className="w-full">
                    <Button variant="primaryRed500" width="full">
                      <ButtonText>Register</ButtonText>
                    </Button>
                  </button>
                </div>
              </div>
            </div>
          </form>

          <Modal
            isOpen={registrationSuccessful}
            onClose={() => {
              setRegistrationSuccessful(false);
            }}
          >
            <div className="w-[450px] phone:w-[300px] text-center py-16">
              <div>
                <Image src={boxedRightTick} />
              </div>
              <div>Registration Successful</div>
            </div>
          </Modal>
        </div>
      </AppLayout>
    );
  }

  return <div>Loading</div>;
}

export default RegisterEvent;
