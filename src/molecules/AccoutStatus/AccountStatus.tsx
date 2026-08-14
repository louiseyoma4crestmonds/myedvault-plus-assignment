import Image from "next/image";
import Link from "next/link";

import CrestLogo from "@/atoms/CrestLogo";
// import Heading from "@/atoms/Heading";
import styles from "./AccountStatus.module.css";

function AccountStatus() {
  return (
    <div className={styles.mainDiv}>
      <div className={styles.leftDiv}>
        <div className={styles.leftSecondDiv}>
          <div className={styles.leftBtnDiv}>
            <Link href="/sign-in">
              <a>
                <Image
                  src="/icons/backArrow.svg"
                  alt="back button"
                  width={12}
                  height={12}
                />
              </a>
            </Link>
            <Link href="/sign-in">Go Back</Link>
          </div>
          <div className="mt-9 ">
            <CrestLogo />
          </div>
          {/* <Heading Tag="h1" variant="xxl" className="mt-8 " mode="red">
            Something Went Wrong!!!
          </Heading> */}
          <div className={styles.text}>Account Status Update</div>
          <div className={styles.span}>
            Your account has been deleted. For questions or support, click here
            to get in touch with us. 👇
          </div>
          <div className={styles.secondDiv}>
            <div className="text-[#FC4409] font-normal text-xl flex items-center gap-2 ">
              {" "}
              <Image
                src="/images/24-support.svg"
                alt="back button"
                width={24}
                height={24}
              />
              Contact Us
            </div>
            <div className="mt-4 rounded p-4 bg-[#FAFAFA] ">
              <div className="flex gap-2 items-center font-medium text-base text-[#262626]">
                <Image
                  src="/images/sms.svg"
                  alt="back button"
                  width={24}
                  height={24}
                />
                support@crestagile.com
              </div>
              <div className="flex gap-2 items-center mt-8 font-medium text-base text-[#262626] ">
                <Image
                  src="/images/call.svg"
                  alt="back button"
                  width={24}
                  height={24}
                />
                +44 740 403 6868
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.rightDiv}>
        <Image
          src="/images/AccountStatus.svg"
          alt="acount status"
          layout="fill"
        />
      </div>
    </div>
  );
}

export default AccountStatus;
