import './App.css'

function App() {
  const nombre = "Angel";
  const carrera = "Ingenieria en sistemas";
  const edad = 20;
  const color = "#f0f8ff";

  const mensaje = edad >= 18 ? "eres mayor de edad" : "eres menor de edad";

  return (
    <div style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      height: "100vh",
      backgroundColor: "#1c1c1e",
            backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 40px, rgba(255,255,255,0.03) 40px, rgba(255,255,255,0.03) 41px), repeating-linear-gradient(90deg, transparent, transparent 40px, rgba(255,255,255,0.03) 40px, rgba(255,255,255,0.03) 41px)",

    }}>
      <div style={{
        backgroundColor: "#2a2a2e",
        padding: "36px 32px",
        borderRadius: "4px",
        width: "320px",
        textAlign: "center",
        boxShadow: "0 0 0 1px #3a3a3e, 0 20px 60px rgba(0,0,0,0.6), 4px 4px 0px #cc0000",
        position: "relative",
        overflow: "hidden",
      }}>
        <h1>Mi perfil</h1>

        <img
          src="/imagenes/yo.jpg"
          alt="Mi foto"
          style={{
            width: "150px",   
            height: "150px",
            borderRadius: "50%",
            objectFit: "cover",
            marginBottom: "10px",
          }}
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