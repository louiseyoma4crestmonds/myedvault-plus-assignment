import Router from "next/router";
import { useEffect } from "react";

function Home(): JSX.Element {
  useEffect(() => {
    Router.replace({ pathname: "/candidate/events/All-Events" });
  }, []);
  return <div />;
}

export default Home;
