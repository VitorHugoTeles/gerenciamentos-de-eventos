export default function Eventos ({titulo, descricao, imagem}) {
    return(
        <>
            <h1>Esse é {titulo}, {descricao}</h1>
            <img src={imagem} alt="" />
        </>
    )
}

