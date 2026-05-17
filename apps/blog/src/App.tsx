import {formatDate} from "@myapp/utils";

import './App.css'

function App() {
 

  return(
    <>
    <h1> Welcome from mono space </h1>
    <h3>{formatDate(new Date())}</h3>
    </>
  )
}

export default App
