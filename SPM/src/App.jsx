import { Route, Routes } from "react-router-dom"
import Home from "./components/Home"
import Header from "./components/Header"
import { Link } from "react-router-dom"
import Contact from "./components/Contact"
import About from "./components/About"

const App = () => {
  return (
    <>
    <h1>Hello world</h1>
    <Header></Header>
    <nav>
      <Link to="/home">Home</Link>
      <br></br>
      <Link to="/contact">Contact</Link>
      <br></br>
      <Link to="/about">About</Link>
    </nav>

    <Routes>
      <Route path="/home" element={<Home></Home>}></Route>
      <Route path="/contact" element={<Contact></Contact>}></Route>
      <Route path="/about" element={<About></About>}></Route>
    </Routes>
    </>
  )
}

export default App