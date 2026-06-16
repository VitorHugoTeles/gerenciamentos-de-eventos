import Galeria from "./galeria"
import Introducao from "./Introducao"
import Navbar from "./Navbar"
import Eventos from "./Eventos"
export default function App (){
  return (
    <>
     <Navbar/>
     <Introducao/>
     <Galeria/>
     <Eventos
      titulo={"casamento"}
      imagem={"images.jpeg"}
      descricao={"que fora feito por nos "}
     />
     <button>Orçamento</button>
     <button>Conheça nosso eventos</button>
    </>
  )
}