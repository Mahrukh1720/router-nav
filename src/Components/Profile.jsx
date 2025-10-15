import { useNavigate } from "react-router-dom"

export default function Profile(){
  let navigate = useNavigate();
  return (<>
  <h1>Profile</h1>
  <button onClick={()=> navigate('/')}>Back  to Home</button> {/*arrow function is use for click*/}
  </>)
}