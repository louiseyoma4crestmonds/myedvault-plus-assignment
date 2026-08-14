import { HeadingPanelProps } from "./HeadingPanel.types";

function HeadingPanel(props: HeadingPanelProps): JSX.Element {
  const { Heading, required = false } = props;
  return (
    <div className="w-full h-[44px] px-4 flex  bg-white200 rounded-lg text-base text-white900 font-bold">
      <div className="self-center">
        {Heading} <span className={required ? "text-red500" : "hidden"}>*</span>
      </div>
    </div>
  );
}

export default HeadingPanel;
