function ExperienceLevel(props: { experience: string }) {
  const { experience } = props;
  return (
    <div className="w-auto p-2 phone:p-1 rounded bg-crest-transparent text-center font-normal text-sm phone:text-[10px]">
      <div>{experience}</div>
    </div>
  );
}

export default ExperienceLevel;
