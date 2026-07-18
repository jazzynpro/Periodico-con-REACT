import React from 'react';

function Header({ seccionActual, setSeccionActual }) {
    const secciones = ['Inicio', 'Mundial', 'Tecnología', 'Casa', 'Autos'];

    return (
        <header className="header-corporativo">
            <div className="header-top">
                <h1 className="logo-periodico">EL PLANETA</h1>
            </div>
            <nav className="nav-secciones">
                {secciones.map((sec) => (
                    <button
                        key={sec}
                        className={`btn-nav ${seccionActual === sec ? 'activo' : ''}`}
                        onClick={() => setSeccionActual(sec)}
                    >
                        {sec}
                    </button>
                ))}
            </nav>
        </header>
    );
}

export default Header;