import Link from "next/link";

export default function NotFound() { return <main className="not-found"><div><h1>404</h1><h2>Esta ruta no existe.</h2><p>Podés volver al portfolio y explorar los proyectos disponibles.</p><Link className="button button-primary" href="/">Volver al inicio</Link></div></main>; }
