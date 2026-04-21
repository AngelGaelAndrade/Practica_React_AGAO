import './App.css'

function App() {
  const nombre = "Angel";
  const carrera = "Ingenieria en sistemas";
  const edad = 20;

  const mensaje = edad >= 18 ? "Eres mayor de edad" : "Eres menor de edad";

  return (
    <div className="contenedor">
      <div className="tarjeta">
        <h1>Mi Perfil</h1>

        <img
          src="/imagenes/yo.jpg"
          alt="Mi foto"
          className="imagen"
        />

        <p><strong>Nombre:</strong> {nombre}</p>
        <p><strong>Carrera:</strong> {carrera}</p>
        <p><strong>Edad:</strong> {edad}</p>
        <p>{mensaje}</p>
      </div>
    </div>
  );
}

export default App