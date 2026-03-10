import React, { useState } from "react";
import "./App.css";

function App() {

  const [menuAberto, setMenuAberto] = useState(false);

  const [abaAtiva, setAbaAtiva] = useState("games");

  const [perguntaAberta, setPerguntaAberta] = useState(null);

  const togglePergunta = (index) => {
    if (perguntaAberta === index) {
      setPerguntaAberta(null);
    } else {
      setPerguntaAberta(index);
    }
  };

  return (
    <div className="app">

    <header>
      <button className="menub" onClick={() => setMenuAberto(!menuAberto)}>
         Menu
      </button>   
    </header>
      {menuAberto && (
        <nav className="menu">
          <p>Início</p>
          <p>Jogos</p>
          <p>Programação</p>
          <p>Contato</p>
        </nav>
      )}

      <hr />

      <h2>Painel GeekHub</h2>

      <div className="tabs">
        <button className="g" onClick={() => setAbaAtiva("games")}>Games</button>
        <button className="t" onClick={() => setAbaAtiva("tech")}>Tecnologia</button>
        <button className="p" onClick={() => setAbaAtiva("prog")}>Programação</button>
      </div>

      <div className="conteudo">
        {abaAtiva === "games" && (
          <ul>
            <li>Pokemon</li>
            <li>Rocket league </li>
            <li>my femboy roomate</li>
          </ul>
        )}

        {abaAtiva === "tech" && (
          <ul>
            <li>Inteligência Artificial</li>
            <li>Computação em Nuvem</li>
            <li>Smartphones dobráveis</li>
          </ul>
        )}

        {abaAtiva === "prog" && (
          <ul>
            <li>JavaScript</li>
            <li>Python</li>
            <li>Java</li>
          </ul>
        )}
      </div>

      <hr />

      
      <h2>Perguntas Frequentes</h2>

      <div className="accordion">

        <div className="pergunta">
          <h3 onClick={() => togglePergunta(1)}>
            O que é React?
          </h3>

          {perguntaAberta === 1 && (
            <p>
              React é uma biblioteca JavaScript para criar interfaces de usuário.
            </p>
          )}
        </div>

        <div className="pergunta">
          <h3 onClick={() => togglePergunta(2)}>
            Para que serve o useState?
          </h3>

          {perguntaAberta === 2 && (
            <p>
              O useState permite controlar estados dentro de componentes React.
            </p>
          )}
        </div>

        <div className="pergunta">
          <h3 onClick={() => togglePergunta(3)}>
            O que são eventos em interfaces?
          </h3>

          {perguntaAberta === 3 && (
            <p>
              Eventos são ações do usuário como clicar, digitar ou mover o mouse.
            </p>
          )}
        </div>

      </div>

    </div>
  );
}

export default App;