import { useEffect } from "react";
import { setPageTitle } from "../utils/setPageTitle";

function About() {
  useEffect(() => {
    setPageTitle("About");
  }, []);



  return (
    <div>Hang tight... work in progress</div>
  )
}

export default About