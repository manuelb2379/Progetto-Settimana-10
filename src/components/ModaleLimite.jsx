import { Modal, ListGroup, Button } from 'react-bootstrap'

function ModaleLimite({ citta, preferiti, residenza, limite, onScegli, onAnnulla }) {
  return (
    <Modal show={citta !== null} onHide={onAnnulla} centered>
      <Modal.Header closeButton>
        <Modal.Title>Preferiti pieni</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        {citta && (
          <p>
            Puoi avere al massimo {limite} preferiti. Scegli quale togliere per aggiungere <strong>{citta.nome}</strong>.
          </p>
        )}

        <ListGroup>
          {preferiti.map((p) => {
            const eResidenza = residenza && residenza.id === p.id

            return (
              <ListGroup.Item key={p.id} action disabled={eResidenza} onClick={() => onScegli(p.id)}>
                {p.nome}
                {eResidenza && ' (comune di residenza)'}
              </ListGroup.Item>
            )
          })}
        </ListGroup>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={onAnnulla}>Annulla</Button>
      </Modal.Footer>
    </Modal>
  )
}

export default ModaleLimite