import { useState } from "react"

function Contador() {
    const [contagem, setContagem] = useState(0)

    return(
        <div>
            <h2>Contador: {contagem}</h2>

            <button onClick={() => {setContagem(contagem + 1)}}>+ 1</button>
            <button onClick={() => {setContagem(contagem - 1)}}>- 1</button>
            <button onClick={() => {setContagem(0)}}>Zerar</button>
        </div>
    )
}

export default Contador