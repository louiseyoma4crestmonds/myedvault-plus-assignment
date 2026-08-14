type RadioProps = {
  id: string;
  label: string;
  state: string;
  toggleStatus: (status: boolean) => void;
  isChecked: boolean;
};

function Radio(props: RadioProps) {
  const { id, label, toggleStatus, isChecked, state } = props;

  if (state === "disabled") {
    return (
      <div className="w-6 h-6 border rounded-full  flex place-content-center bg-white100 ">
        <div className="w-2 h-2 rounded-full bg-white500 self-center" />
      </div>
    );
  }

  if (state === "error") {
    return (
      <div className="w-6 h-6 border border-primaryThree500 rounded-full  flex place-content-center">
        {isChecked ? (
          <div className="w-2 h-2 rounded-full bg-primaryThree500 self-center" />
        ) : (
          ""
        )}
      </div>
    );
  }

  return (
    <div
      id={id}
      className="flex gap-x-2 cursor-pointer"
      tabIndex={0}
      role="button"
      onKeyDown={() => {
        toggleStatus(!isChecked);
      }}
      onClick={() => {
        toggleStatus(!isChecked);
      }}
    >
      <div className="self-center w-6 h-6 border rounded-full  flex place-content-center hover:border-primaryOne200">
        {isChecked ? (
          <div className="w-2 h-2 rounded-full bg-primaryOne500 self-center" />
        ) : (
          ""
        )}
      </div>
      <div className="self-center">{label}</div>
    </div>
  );
}

export default Radio;
