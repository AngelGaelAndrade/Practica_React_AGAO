import './App.css'
import Tarjeta from './Tarjeta';

function App() {
  
  const personas = [
    {
      nombre: "Angel",
      carrera: "ingenieria en sistemas",
      edad: 20,
      imagen: "imagenes/yo.jpg"
    },
    {
      nombre: "Lucan",
      carrera: "ingenieria en software",
      edad: 26,
      imagen: "https://picsum.photos/id/6/300/200"
    },
    {
      nombre: "Adriana",
      carrera: "diseño textil",
      edad: 19,
      imagen: "https://picsum.photos/id/2/300/200"
    }
  ];


  return (
    <div className="contenedor">
      {
        personas.map((persona, index) => (
          <Tarjeta
            key={index}
            nombre={persona.nombre}
            carrera={persona.carrera}
            edad={persona.edad}
            imagen={persona.imagen}
          />
        ))
      }

    </div>
  );
}

export default App