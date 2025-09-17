import { BrowserRouter, Routes, Route } from "react-router";
import HomeScreen from "./presentation/screens/home/HomeScreen";

function App() {
	return (
		<>
			<BrowserRouter>
				<Routes>
					{/* Ruta principal */}
					<Route path="/" element={<HomeScreen />} />

					{/* Ejemplo de otras rutas */}
					<Route path="/about" element={<div>Sobre mí</div>} />
					<Route path="/projects" element={<div>Proyectos</div>} />
					<Route path="/contact" element={<div>Contacto</div>} />

					{/* Ruta por defecto (404) */}
					<Route path="*" element={<div>Página no encontrada</div>} />
				</Routes>
			</BrowserRouter>
			,
		</>
	);
}

export default App;
