import Button from "@/admin/atoms/Button";
import styles from "./RecentAction.module.css";

function RecentAction(): JSX.Element {
  return (
    <div className={styles.frame}>
      <div className={styles.actionFrame}>
        <div className="w-[90%] text-[#3C3C3C]">
          <div className="flex flex-col">
            <div className="font-bold mr-4">paul.effiong@crestagile.com</div>
            <div className="">edited a user video list</div>
          </div>
          <div className="text-sm">User Video List</div>
        </div>
        <div className="w-[10%]">
          <Button variant="secondaryPrimaryTwo500">View</Button>
        </div>
      </div>

      <div className={styles.actionFrame}>
        <div className="w-[90%] text-[#3C3C3C]">
          <div className="flex flex-col">
            <div className="font-bold mr-4">paul.effiong@crestagile.com</div>
            <div className="">edited a user video list</div>
          </div>
          <div className="text-sm">User Video List</div>
        </div>
        <div className="w-[10%]">
          <Button variant="secondaryPrimaryTwo500">View</Button>
        </div>
      </div>
    </div>
  );
}

export default RecentAction;
