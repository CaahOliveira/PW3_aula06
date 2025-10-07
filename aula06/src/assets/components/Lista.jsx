import React from "react";
import './Lista.css';


  return (
    <div className="lista-container">
        {itens && itens.length > 0 ? (
          <ul className="lista">
            {itens.map((item, index) => (
                <li key={index} className="item">
                    {item}
                </li>
            ))}
            </ul>
        ) : (
          <p className="vazia">Nenhum item na lista.</p>
        )}
    </div>
    );

    export default function Lista({ itens }) {
}

