import { NavLink } from "react-router";
import { FaTimes, FaHome } from "react-icons/fa";

function Preferiti({ preferiti, residenza, onRimuovi }) {
  if (preferiti.length === 0) return null;

  return (
    <nav aria-label="Città preferite">
      <ul className="d-flex flex-wrap gap-2 list-unstyled mb-0">
        {preferiti.map((p) => {
          const eResidenza = residenza && residenza.id === p.id;

          return (
            <li
              key={p.id}
              className="d-flex align-items-center rounded-pill sfondo-card ps-3 pe-1 py-1"
            >
              <NavLink
                to={`/meteo/${encodeURIComponent(p.nome)}`}
                className="d-flex align-items-center gap-1 small text-decoration-none preferito-link"
              >
                {eResidenza && (
                  <FaHome className="small" aria-label="Comune di residenza" />
                )}
                {p.nome}
              </NavLink>
              <button
                type="button"
                className="d-flex p-2 border-0 bg-transparent rounded-circle small testo-tenue preferito-rimuovi"
                onClick={() => onRimuovi(p.id)}
                aria-label={`Rimuovi ${p.nome} dai preferiti`}
              >
                <FaTimes />
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export default Preferiti;
