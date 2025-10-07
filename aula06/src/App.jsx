import React, {useState} from 'react';
import './App.css';
import Lista from '.components/Lista';

  return (
    <div className="App">
      <h1>Minha Lista de Itens</h1>

      <div className="controls">
        <input
          type="text"
          placeholder="Buscar item"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          className='input'
        />

        <div className="add-item">
          <input
            type="text"
            placeholder="Adicionar novo item"
            value={novoItem}
            onChange={(e) => setNovoItem(e.target.value)}
            className='input'
          />
          <button onClick={adicionarItem} className='button'>Adicionar</button>
        </div>

        <button onClick={limparLista} className='button clear-button'>Limpar Lista</button>
      </div>

      <Lista itens={itensFiltrados} />
    </div>
  );
 

export default function App() {
  const [meusItens, setMeusItens] = useState([
    ""
  ]);

  const [novoItem, setNovoItem] = useState("");
  const [buscar, setBuscar] = useState("");

  const itensFiltrados = meusItens.filter((item) =>
    item.toLowerCase().includes(buscar.toLowerCase())
  );

  const adicionarItem = () => {
    if (novoItem.trim() !== "") {
      setMeusItens([...meusItens, novoItem]);
      setNovoItem("");
    } else {
      alert("Digite um nome válido.");
    }
  };

  const limparLista = () => {
    setMeusItens([]);
  };

  }