import Router from "next/router";
import Button from "@/admin/atoms/Button";
import styles from "./NoUserAdded.module.css";

type NoUserAddedProps = {
  isMobile: boolean;
};

function NoUserAdded(props: NoUserAddedProps): JSX.Element {
  const { isMobile } = props;

  return (
    <div className={styles.frame}>
      <div className="w-full h-full bg-white rounded-lg flex flex-col justify-center items-center">
        <div className="text-neutral-800 text-[32px] font-bold ">
          No Users Created
        </div>
        <div className="text-center text-[#818181] text-2xl font-normal leading-9">
          Please create a user
        </div>
        <div className="w-full flex justify-center mt-8">
          <Button
            variant="primaryPrimaryTwo500"
            width={isMobile ? "full" : "normal"}
            onClick={() => {
              Router.replace({
                pathname: "/admin-portal/user-management/create-user",
              });
            }}
          >
            <span className="flex px-2">
              <img
                src="/icons/plusWhite.svg"
                width={16}
                height={16}
                alt="plus"
              />
              <p className="ml-2 phone:w-full phone:text-center">Create User</p>
            </span>
          </Button>
        </div>
      </div>
    </div>
  );
}

export default NoUserAdded;
