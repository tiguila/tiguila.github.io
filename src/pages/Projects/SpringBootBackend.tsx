import { useEffect } from "react";
import { setPageTitle } from "../../utils/setPageTitle";

function SpringBootBackend() {
  useEffect(() => {
    setPageTitle("Spring Boot Backend Project");
  }, []);

  
  return (
    <div>Spring boot backend api (java)</div>
  )
}

export default SpringBootBackend