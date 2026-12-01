import React, { useState, useEffect } from 'react';
import { auth, storage } from '../firebaseConfig';

function AuthAndStorage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [usuario, setUsuario] = useState(null);
  const [archivo, setArchivo] = useState(null);
  const [progreso, setProgreso] = useState(0);
  const [urlDescarga, setUrlDescarga] = useState('');
  const [mensaje, setMensaje] = useState('');

  // Verifica si el usuario tiene sesión iniciada
  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      setUsuario(user);
    });
    return () => unsubscribe();
  }, []);

  // Registrar nuevo usuario en Firebase Auth
  const handleRegister = async (e) => {
    e.preventDefault();
    setMensaje('');
    try {
      await auth.createUserWithEmailAndPassword(email, password);
      setMensaje('¡Usuario registrado y sesión iniciada con éxito!');
      setEmail('');
      setPassword('');
    } catch (error) {
      setMensaje('Error al registrar: ' + error.message);
    }
  };

  // Iniciar sesión con usuario existente
  const handleLogin = async (e) => {
    e.preventDefault();
    setMensaje('');
    try {
      await auth.signInWithEmailAndPassword(email, password);
      setMensaje('¡Inicio de sesión exitoso!');
      setEmail('');
      setPassword('');
    } catch (error) {
      setMensaje('Error al iniciar sesión: ' + error.message);
    }
  };

  // Cerrar sesión
  const handleLogout = async () => {
    await auth.signOut();
    setUrlDescarga('');
    setProgreso(0);
    setMensaje('Sesión cerrada.');
  };

  // Subir archivo a Firebase Storage
  const handleUpload = () => {
    if (!archivo) {
      alert('Por favor selecciona un archivo primero.');
      return;
    }

    const storageRef = storage.ref('uploads/' + archivo.name);
    const uploadTask = storageRef.put(archivo);

    uploadTask.on(
      'state_changed',
      (snapshot) => {
        const porcentaje = Math.round(
          (snapshot.bytesTransferred / snapshot.totalBytes) * 100
        );
        setProgreso(porcentaje);
      },
      (error) => {
        console.error('Error al subir archivo:', error);
        setMensaje('Error al subir archivo: ' + error.message);
      },
      () => {
        uploadTask.snapshot.ref.getDownloadURL().then((downloadURL) => {
          setUrlDescarga(downloadURL);
          setMensaje('¡Archivo subido correctamente!');
        });
      }
    );
  };

  return (
    <div className="my-4">
      <h2 className="mb-3">Ejercicio 3: Autenticación y Subida de Archivos (Firebase)</h2>

      <div className="card shadow-sm">
        <div className="card-body">
          {!usuario ? (
            // Sección de Registro / Inicio de Sesión
            <form>
              <h5 className="card-title mb-3">Registro / Inicio de Sesión</h5>
              <div className="mb-3">
                <label className="form-label">Correo electrónico</label>
                <input
                  type="email"
                  className="form-control"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Ingresa tu correo"
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Contraseña (mínimo 6 caracteres)</label>
                <input
                  type="password"
                  className="form-control"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Ingresa tu contraseña"
                />
              </div>
              <button type="button" className="btn btn-primary me-2" onClick={handleRegister}>
                Registrarse
              </button>
              <button type="button" className="btn btn-secondary" onClick={handleLogin}>
                Iniciar Sesión
              </button>
            </form>
          ) : (
            // Sección de Subida de Archivos
            <div>
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h5 className="mb-0">Bienvenido: {usuario.email}</h5>
                <button className="btn btn-outline-danger btn-sm" onClick={handleLogout}>
                  Cerrar Sesión
                </button>
              </div>

              <hr />

              <h6>Subir archivo a Firebase Storage</h6>
              <div className="mb-3">
                <input
                  type="file"
                  className="form-control"
                  onChange={(e) => setArchivo(e.target.files[0])}
                />
              </div>
              <button className="btn btn-success" onClick={handleUpload}>
                Subir Archivo
              </button>

              {progreso > 0 && (
                <div className="progress mt-3">
                  <div
                    className="progress-bar"
                    role="progressbar"
                    style={{ width: `${progreso}%` }}
                  >
                    {progreso}%
                  </div>
                </div>
              )}

              {urlDescarga && (
                <div className="alert alert-info mt-3 mb-0">
                  Archivo disponible en:{' '}
                  <a href={urlDescarga} target="_blank" rel="noreferrer">
                    Ver archivo subido
                  </a>
                </div>
              )}
            </div>
          )}

          {mensaje && <div className="alert alert-secondary mt-3 mb-0">{mensaje}</div>}
        </div>
      </div>
    </div>
  );
}

export default AuthAndStorage;