type PlanPillProps = {
  name: string;
};

function PlanPill(props: PlanPillProps): JSX.Element {
  const { name } = props;

  return (
    <div className="self-center w-auto text-center">
      <div className="p-2 rounded bg-[#EDEEFC] text-blue500">{name}</div>
    </div>
  );
}

export default PlanPill;
