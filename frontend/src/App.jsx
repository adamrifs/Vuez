import { Routes, Route } from "react-router-dom"
import Ticket from "./pages/Ticket"
import Form from "./pages/Form"

function App() {

  return (
    <>
      <Routes>
        <Route path="/" element={<Ticket />} />
        <Route path="/form" element={<Form />} />
      </Routes>
    </>
  )
}

export default App
