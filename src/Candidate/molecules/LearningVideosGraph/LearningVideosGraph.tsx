type LearningVideosGraphProps = {
  selectedRadioBtn: string;
};

function LearningVideosGraph(props: LearningVideosGraphProps) {
  const { selectedRadioBtn } = props;
  return (
    <div>
      <div>
        {selectedRadioBtn === "first" ? (
          <div> this is first learning journey graph for videos </div>
        ) : (
          <div>this is second learning journey gragh for videos</div>
        )}
      </div>
    </div>
  );
}

export default LearningVideosGraph;
