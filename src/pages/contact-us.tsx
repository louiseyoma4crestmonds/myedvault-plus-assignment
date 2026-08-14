import ContactUsBackground from "@/admin/molecules/ContactUsBackground";
import HomeHeader from "./seoComponent";

function ContactUsPage(): JSX.Element {
  return (
    <>
      <HomeHeader title="Contact Us" />
      <div>
        <ContactUsBackground />
      </div>
    </>
  );
}

export default ContactUsPage;
