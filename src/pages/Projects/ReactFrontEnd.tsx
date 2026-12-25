
import { useEffect } from "react";
import { setPageTitle } from "../../utils/setPageTitle";

function ReactFrontEnd() {
  useEffect(() => {
    setPageTitle("Banking Application Frontend Project");
  }, []);

  
  return (
    <div>Banking Application Frontend Project (React)</div>
  )
}

export default ReactFrontEnd;