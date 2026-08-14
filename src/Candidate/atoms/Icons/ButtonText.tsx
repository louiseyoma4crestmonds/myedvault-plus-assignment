import React from "react";

type ButtonTextProps = {
  children: React.ReactNode;
};

function ButtonText(props: ButtonTextProps) {
  const { children } = props;
  return <div className="w-full text-center">{children}</div>;
}
export default ButtonText;
