import styles from "./RadioButton.module.css";

type RadioButtonProps = {
  id: string;
  text: string;
  value: string;
  name: string;
  onChange: (arg: any) => void;
  isChecked: boolean;
  // setText: () => void
};

function RadioButton(props: RadioButtonProps) {
  const { id, text, name, value, onChange, isChecked } = props;

  return (
    <div>
      <label
        htmlFor={id}
        className={`"flex items-center cursor-pointer text-[#7B7B7B] font-medium text-lg" ${
          isChecked
            ? "border-2 text-[#FFFFFF] border-[#5C35C3] rounded-lg items-center font-medium text-sm flex py-2 px-3 bg-[#4D2DBA] phone:text-[10px] phone:px-1 phone:py-1.5 phone:w-full phone:text-center "
            : "flex items-center bg-[#F0F0F0] cursor-pointer px-3 text-[#7B7B7B] py-2.5 font-medium text-sm phone:text-[10px] phone:px-1 phone:py-2 phone:w-full phone:text-center "
        }  `}
      >
        <input
          className={styles.radio_input}
          type="radio"
          id={id}
          name={name}
          value={value}
          onChange={onChange}
          checked={isChecked}
        />
        {/* <span className={styles.custom_radio} /> */}
        <span className="w-full"> {text}</span>
        {/* <span className="custom_radio" />   */}
      </label>
    </div>
  );
}

export default RadioButton;
