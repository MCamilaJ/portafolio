import { Link } from "react-router";
function Inicio() {
    return (
        <main className="flex items-center justify-center pt-16 pb-4">
            <div className="flex-1 flex flex-col items-center gap-16 min-h-0">
                <h1>Pagina principal</h1>
                <Link to="/" className="flex-1 flex flex-col items-center gap-16 min-h-0">Ir a Hola Mundo</Link>
            </div>
        </main>
    );
}

export default Inicio;      