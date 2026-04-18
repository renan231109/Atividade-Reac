import { useState } from "react";

function Formulario() {
  // 1. Inicializar os estados
  const [nome, setNome] = useState('');
  const [mensagem, setMensagem] = useState('');

  // 2. Função para lidar com o envio
  function handleSubmit() {
    if (nome.trim() === '') {
      setMensagem('Por favor informe seu nome');
      return; // Para a execução aqui se o nome estiver vazio
    }
    
    // Se passou do IF, o nome foi preenchido
    setMensagem(`Olá, ${nome}. Seja bem-vindo!`);
  }

  // 3. Renderização do componente
  return (
    <div>
      <input
        type="text"
        placeholder="Digite seu nome"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
      />
      <button onClick={handleSubmit}>Enviar</button>
      
      {/* Exibe a mensagem apenas se ela não estiver vazia */}
      {mensagem && <p>{mensagem}</p>}
    </div>
  );
}

export default Formulario;