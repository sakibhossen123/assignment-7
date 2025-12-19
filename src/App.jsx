import "./App.css";
import Navbar from "./conponent/Navbar";
import Banner from "./Banner";
import Footer from "./conponent/Footer";
import IssueMnage from "./conponent/IssueMnage";
import { Suspense, useState } from "react";

const IssuePromise = async()=>{
  const result = await fetch('/data.json')
  return result.json()
}

 const FetchPromise = IssuePromise();
function App() {
  const [data,setData]=useState(FetchPromise)
  const [taskStatas,setTaskStatas]=useState([])
  const [Resolveds,setResolved]=useState([])
  const [InProgress, setInProgress] = useState(0)
  const [Resolved,setResolve] = useState(0)
  // console.log(InProgress,TaskStatas);
  // console.log(FetchPromise);
  return (
    <>
      <Navbar></Navbar>
      <Banner  Resolved={Resolved} InProgress={InProgress}></Banner>
      <Suspense fallback={<h1>loading...</h1>}>
        <IssueMnage
        FetchPromise={FetchPromise} 
        data={data}
        setData={setData}
        Resolveds={Resolveds}
        setResolved={setResolved}
        taskStatas={taskStatas}
        setTaskStatas={setTaskStatas}
        InProgress={InProgress}
        setInProgress={setInProgress}
        Resolved={Resolved}
        setResolve={setResolve}
      ></IssueMnage>
      </Suspense>
      <Footer></Footer>
    </>
  );
}

export default App;
