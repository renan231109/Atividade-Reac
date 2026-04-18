function  CartaoPerfil(props){
    return(
        <div>
            <h3>Apresentação</h3>
            <p>Nome: {props.nome}, Idade: {props.idade}, Profissão: {props.profissao}</p>
        </div>
    )
}

export default CartaoPerfil