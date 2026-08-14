export type ToggleSwitchProps = {
  value: boolean;
  onChange: () => void;
  idTrack: string;
};

function ToggleSwitch(props: ToggleSwitchProps): JSX.Element {
  const { value, onChange, idTrack } = props;

  const toggleClass = "transform translate-x-4";

  return (
    <div
      onClick={onChange}
      onKeyDown={() => {}}
      role="button"
      tabIndex={0}
      className={`md:w-10 md:h-5 w-10 h-5 flex px-1 items-center ${
        value === true ? "bg-[#4856DD]" : "bg-gray-300"
      } rounded-full  cursor-pointer`}
      id={idTrack}
    >
      <input
        type="hidden"
        value={`${value === true}`}
        id={`input4${idTrack}`}
      />
      <div
        className={`
            md:w-4 md:h-4 h-4 w-4 bg-white rounded-full shadow-md transition transform${
              value ? toggleClass : null
            } `}
      />
    </div>
  );
}

export default ToggleSwitch;
