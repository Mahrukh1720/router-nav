import { BrowserRouter, HashRouter, Link, MemoryRouter, Navigate, Route, Routes } from "react-router-dom";
import Home from "./Components/Home";
import Post from "./Components/Post";
import Profile from "./Components/Profile";
import PostItems from "./Components/PostItems";

export default function App(){
  return (<>
{/* http://localhost:5173/posts */}
{/*<HashRouter> suffle your url bar */}

{/*<MemoryRouter>*/} {/*hiding neceesary details and store */}

<BrowserRouter>
<div className="container">
  <header className="d-flex  flex-wrap justify-content-center py-3 mb-4 border-bottom">
      <Link to={'/'} className="d-flex align-items-center mb-3 mb-md-0 me-md-auto text-dark text-decoration-none"><span  className="fs-4" >App Logo</span></Link>

    <ul className="nav nav-pills">
      <li className="nav-item"> <Link className="nav-link" to={'/'}>Home</Link></li>
       <li className="nav-item"> <Link className="nav-link" to={'profile'}>Profile</Link></li>
        <li className="nav-item"> <Link className="nav-link"to={'post'}>Post</Link></li>
    </ul>

  {/* <a href="/"App Logo</a>


  <Link to={'/'}>Home</Link> <br/>
  <Link to={'profile'}>Profile</Link> <br/>
  <Link to={'post'}>Post</Link> 

  {/*<Link to={{
    pathname:'profile', hash: '#unknown', search:'?profile=true'}}>Profile</Link> <br/>
  <Link to={'post'}>Post</Link>  (meta data)
    <Link to={{
    pathname:'post', hash: '#unknown', search:'?profile=true'}}>Profile</Link> <br/>
  <Link to={'post'}>Post</Link>'post'}>Post</Link>*/}


</header>
{/*</div>*/}
 <Routes>
  <Route path="/" element={< Home/>}/>
  <Route path="post" element={< Post/>}/>
   <Route path="post/cat" element={< Post/>}/>
   <Route path="post/:no" element={< PostItems/>}/>
  <Route path="profile" element={<Navigate replace to={'/'}/>}/>
   <Route path="profile/:id" element={< Profile/>}/> {/*id attribute, postitem*/}


 {/*<Route path="*" element={<404/>}/>404*/}

 </Routes>
 <footer>Footer</footer> 
  </div>

 </BrowserRouter>
 {/*</HashRouter> */}

 {/*</MemoryRouter>*/}
  </>)
}