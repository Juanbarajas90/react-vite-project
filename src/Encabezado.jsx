import './Encabezado.css'

function Encabezado() {
    return (
        <header className="encabezado">
            <div className="brand">
                <h1>Juan Barajas Mateus</h1>
                <div className="texto-encab">Desarrollo de la actividad con React-Vite</div>
            </div>

            <nav className="encab-nav">
                <ul>
                    <li><a href="https://github.com/Juanbarajas90?tab=repositories" target="_blank">Repo</a></li>
                </ul>
            </nav>
        </header>
    )}

export default Encabezado