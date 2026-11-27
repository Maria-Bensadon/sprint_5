import { Routes, Route } from "react-router";
import { BarraNavegacion } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { TodosLosCursos } from "./components/views/ObtenerCursos";
import { DetalleCurso } from "./components/views/DetalleCurso";
import { AgregarCurso } from "./components/views/AgregarCurso";
import { EdicionCurso } from "./components/views/EditarCurso";
import { NotFound } from "./components/views/404NotFound";
import { ToastContainer } from "react-toastify";

function App() {
  return (
    <>

      <header className="sticky top-0 z-50">
        <BarraNavegacion />
      </header>

      <main className="p-4 max-w-7xl mx-auto">
        <ToastContainer />
        <Routes>
          <Route path="/" element={<TodosLosCursos />} />
          <Route path="/cursos/nuevo" element={<AgregarCurso />} />
          <Route path="/cursos/:id" element={<DetalleCurso />} />
          <Route path="/cursos/:id/editar" element={<EdicionCurso />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <footer>
        <Footer />
      </footer>
    </>
  );
}

export default App;
