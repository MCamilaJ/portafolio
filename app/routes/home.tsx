import type { Route } from "./+types/home";
import { Welcome } from "../welcome/welcome";
import { Link } from "react-router";
import Inicio from "../principal/inicio";

export function meta({ }: Route.MetaArgs) {
  return [
    { title: "Portafolio" },
    { name: "description", content: "Portafolio" },
  ];
}

export default function Home() {
  return (
    <div>
      <Welcome />
      <Link to="/inicio" className="flex-1 flex flex-col items-center gap-16 min-h-0">Ir a Inicio</Link>
    </div>);

}
