import { useState  } from "react";
import {useEffect} from "react";

function App(){
    const [count, setCount] = useState(0);
    const [toggle, setToggle] = useState(true);
    const updateNumber = () =>{
      document.title = `Count:${count}`;
      setCount(count + 1);
    }
    const toggleChange = () =>{
      setToggle (!toggle);
    }

    useEffect(() =>{
       console.log("Effect run : Title updated")
    }, [count, toggle])
   return(
      <>
        <div  style={{
          display:"flex",
          alignItems:"center",
          flexDirection:"column",
          height:"100vh",
          gap:"20px",
        }}>
                  <h1>Document Title Syncer</h1>
                  <h3 style={{
                    marginTop:"20px",
                  }}>Currect Count:{count}</h3>
                  <button onClick={updateNumber}> Increment Count</button>
                  <button onClick={toggleChange}> Toggle Other State (Watch Console)</button>
                  <p>Other state is:{toggle ? "True":"False"}</p>
        </div>
      </>
   )
}
export default App