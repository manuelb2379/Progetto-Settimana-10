import { useState } from 'react'
import { Modal, Form, Button } from 'react-bootstrap'
import { cercaLuogo } from '../api/openweather'
import { messaggioNonTrovata } from '../utils/meteo'

function ModaleResidenza({ show, onConferma }) {
  const [testo, setTesto] = useState('')
  const [errore, setErrore] = useState('')
  const [inCerca, setInCerca] = useState(false)

  const conferma = async (e) => {
    e.preventDefault()
    const nome = testo.trim()

    if (nome === '') {
      setErrore('Scrivi il nome del tuo comune.')
      return
    }

    setInCerca(true)
    try {
      const luogo = await cercaLuogo(nome)
      if (!luogo) {
        setErrore(messaggioNonTrovata(nome))
        return
      }
      setTesto('')
      setErrore('')
      onConferma(luogo)
    } catch (err) {
      console.error(err)
      setErrore('Errore di connessione, riprova tra poco.')
    } finally {
      setInCerca(false)
    }
  }

  return (
    <Modal show={show} backdrop="static" keyboard={false} centered>
      <Form onSubmit={conferma} noValidate>
        <Modal.Header>
          <Modal.Title>Benvenuto su Metecode</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Form.Group controlId="residenza">
            <Form.Label>In quale comune vivi?</Form.Label>
            <Form.Control
              type="text"
              placeholder="es. Montespertoli"
              value={testo}
              onChange={(e) => {
                setTesto(e.target.value)
                setErrore('')
              }}
              isInvalid={errore !== ''}
              autoFocus
            />
            <Form.Control.Feedback type="invalid">{errore}</Form.Control.Feedback>
            <Form.Text>Se il tuo comune non si trova, prova con la provincia o la città più vicina</Form.Text>
          </Form.Group>
        </Modal.Body>

        <Modal.Footer>
          <Button type="submit" disabled={inCerca}>
            {inCerca ? 'Controllo' : 'Conferma'}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  )
}

export default ModaleResidenza