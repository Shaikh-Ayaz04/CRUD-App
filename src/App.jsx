import { Route, Routes } from "react-router-dom"
import CRUD from "./CRUD"
import Read from "./Read"
import Edit from "./Edit"


function App() {
 

  return (
    <>
    <Routes>
      <Route path="/" element={<Read/>}/>
      <Route path="/create" element={<CRUD />}/>
      <Route path="/edit" element={<Edit />}/>
    </Routes>
    </>
  )
}

export default App
