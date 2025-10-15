import { useLocation, useParams } from "react-router-dom"

export default function PostItems(){
    let params = useParams(); {/* params is hooks get url parts, uselocation is use for return the current location */}
    let location = useLocation();
    console.log(location);
  return (<>
  <h1>Post No. {params.no}</h1>
   {/* <h1>Post Id. {params.id}</h1> */}
    <h1> {location.pathname}</h1>
  
  
  </>)
}