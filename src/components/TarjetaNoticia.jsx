import React from 'react';

function TarjetaNoticia({ info }) {
    return (
        <article className="card-noticia">
            <div className="card-imagen-placeholder">
                {info.seccion ? `Sección: ${info.seccion}` : 'Actualidad'}
            </div>
            <div className="card-body">
                <h3 className="card-title">{info.title}</h3>
                <p className="card-text">{info.body}</p>
                <button className="btn-leer-mas" onClick={() => alert(`Leyendo: ${info.title}`)}>
                </button>
            </div>
        </article>
    );
}

export default TarjetaNoticia;