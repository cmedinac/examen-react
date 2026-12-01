import React, { useState } from 'react';
import SimpleReactValidator from 'simple-react-validator';
import { db } from '../firebaseConfig';

function ContactForm() {
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [exito, setExito] = useState('');

  const [validator] = useState(
    new SimpleReactValidator({
      messages: {
        required: 'Este campo es obligatorio.',
        email: 'Ingresa un correo electrónico válido.',
        min: 'Debe tener al menos :min caracteres.'
      }
    })
  );
  const [, forceUpdate] = useState();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setExito('');

    if (validator.allValid()) {
      try {
        await db.collection('contactos').add({
          nombre: nombre,
          correo: correo,
          mensaje: mensaje,
          fecha: new Date().toLocaleString()
        });

        setExito('¡Datos guardados correctamente en Firestore!');
        setNombre('');
        setCorreo('');
        setMensaje('');
        validator.hideMessages();
      } catch (error) {
        console.error('Error al guardar en Firestore:', error);
        alert('Ocurrió un error al guardar los datos.');
      }
    } else {
      validator.showMessages();
      forceUpdate(1);
    }
  };

  return (
    <div className="my-4">
      <h2 className="mb-3">Ejercicio 2: Formulario de Contacto (Firestore)</h2>

      <div className="card shadow-sm">
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Nombre:</label>
              <input
                type="text"
                className="form-control"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                placeholder="Ej: Cristian Medina"
              />
              <div className="text-danger small">
                {validator.message('nombre', nombre, 'required')}
              </div>
            </div>

            <div className="mb-3">
              <label className="form-label">Correo electrónico:</label>
              <input
                type="email"
                className="form-control"
                value={correo}
                onChange={(e) => setCorreo(e.target.value)}
                placeholder="Ej: correo@ejemplo.com"
              />
              <div className="text-danger small">
                {validator.message('correo', correo, 'required|email')}
              </div>
            </div>

            <div className="mb-3">
              <label className="form-label">Mensaje:</label>
              <textarea
                className="form-control"
                rows="3"
                value={mensaje}
                onChange={(e) => setMensaje(e.target.value)}
                placeholder="Escribe tu mensaje (mínimo 10 caracteres)"
              />
              <div className="text-danger small">
                {validator.message('mensaje', mensaje, 'required|min:10')}
              </div>
            </div>

            <button type="submit" className="btn btn-success">
              Enviar a Firebase
            </button>

            {exito && <div className="alert alert-success mt-3 mb-0">{exito}</div>}
          </form>
        </div>
      </div>
    </div>
  );
}

export default ContactForm;