
import { BackgroundBeamsWithCollision } from "./components/ui/background-beams-with-collision"
import Gallery from "./pages/gallery"
import Home from "./pages/home"
function App() {
 

  return (

    <div>
      <BackgroundBeamsWithCollision 
      children="Dia 4 de outubro, o dia mais especial do ano!🎆"
      className="bg-black text-white font-bold text-2xl relative top-60"/>
      <Home />
      <Gallery />
     
    </div>
  )
}

export default App
