import React from "react";

type StarProp = {
  star: string;
};

function StarEarned(props: StarProp): JSX.Element {
  const { star } = props;

  const createStar = (starNeeded: string): any => {
    let starDiv = "";
    if (starNeeded === "0") {
      starDiv = "0";
    } else {
      for (let i = 0; i < Number(starNeeded); i += 1) {
        starDiv +=
          "<Image src='/icons/star1.svg' alt='' width={20} height={20} alt='star'/>";
      }
    }
    return (
      <span
        className="flex flex-row h-5 ml-2"
        dangerouslySetInnerHTML={{ __html: starDiv }}
      />
    );
  };

  return <div className="w-full h-6">{createStar(star)}</div>;
}
export default StarEarned;
