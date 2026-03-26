// Components 
import Navbar from "./components/Navbar"
import About from "./components/About"
import Footer from "./components/Footer"
import Products from "./components/Product"
import Search from "./components/Search"

function App() 
{
    return(
        <div>
        <Navbar></Navbar>
        <Search></Search>
        <Products></Products>
        <About></About>
        <Footer></Footer>
    </div>
    )
    
    
}

export default App