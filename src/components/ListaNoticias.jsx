import React from 'react';
import TarjetaNoticia from './TarjetaNoticia';

function ListaNoticias({ noticias }) {
    return (
        <div className="contenedor-lista">
            <div className="grid-noticias">
                {noticias.map((noticia) => (
                    <TarjetaNoticia key={noticia.id} info={noticia} />
                ))}
            </div>
        </div>
    );
}

export default ListaNoticias;