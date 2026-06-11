import { useState, useEffect } from "react";
import "./estilo1.css";

function Principal() {
  const imagenes = [
   "/ina2.jpg",
  "/ima3.jpg",
  "/ima4.jpg",
 
  ];

  const [pagina, setPagina] = useState("bienvenida");
  const [indice, setIndice] = useState(0);

  useEffect(() => {
    const intervalo = setInterval(() => {
      setIndice((prev) => (prev + 1) % imagenes.length);
    }, 3000);

    return () => clearInterval(intervalo);
  }, []);

  return (
    <div className="contenedor">
      <header>
        <h1>EXAMEN FINAL DE ANA CAROLINA HERRERA </h1>
      </header>

      <aside className="menu">
        <h3>MENU</h3>

        <button onClick={() => setPagina("bienvenida")}>
          BIENVENIDA
        </button>

        <button onClick={() => setPagina("perfil")}>
          PERFIL
        </button>
      </aside>

      <main>
        {pagina === "bienvenida" ? (
          <>
            <h2>Bienvenida</h2>

            <img
              src={imagenes[indice]}
              alt="Carrusel"
              className="carrusel"
            />
          </>
        ) : (
          <>
            <h2>Perfil</h2>

            <div className="letraA">
  <div></div>
  <div className="on"></div>
  <div className="on"></div>
  <div></div>

  <div className="on"></div>
  <div></div>
  <div></div>
  <div className="on"></div>

  <div className="on"></div>
  <div className="on"></div>
  <div className="on"></div>
  <div className="on"></div>

  <div className="on"></div>
  <div></div>
  <div></div>
  <div className="on"></div>

  <div className="on"></div>
  <div></div>
  <div></div>
  <div className="on"></div>
</div>
          </>
        )}
      </main>

      <aside className="publicidad">
        <h3>PUBLICIDAD</h3>
<div className="col-12 col-md-4">

          <div className="text-center">

         
         

           

          </div>

          <h3 className="mt-5">Noticias</h3>

          <div className="card mb-3">
  <img
    src="/ima3.jpg"
    alt="Planificación del Territorio"
    style={{
      width: "100%",
      height: "180px",
      objectFit: "cover"
    }}
  />

  <div className="card-body">
    <h6>Planificación del Territorio</h6>
    <p className="small">
      llega el mundial a mexico
    </p>
  </div>
</div>

         
         

     <div className="card mb-3">
  <img
    src="/ina2.jpg"
    alt="Planificación del Territorio"
    style={{
      width: "100%",
      height: "180px",
      objectFit: "cover"
    }}
  />

  <div className="card-body">
    <h6>Planificación del Territorio</h6>
    <p className="small">
      se habre con brovhe de oro con los invitados de bts
    </p>
  </div>
</div>

        </div>
      </aside>

      <footer>
        Diseñado por Ana Carolina Herrera , 2026
      </footer>
    </div>
  );
}

export default Principal;