import React from 'react';
import ProductList from './components/ProductList';
import ContactForm from './components/ContactForm';
import AuthAndStorage from './components/AuthAndStorage';

function App() {
  return (
    <div className="container py-4">
      <header className="text-center mb-4 pb-3 border-bottom">
        <h1 className="fw-bold">Examen Programación de Componentes</h1>
        <p className="text-muted mb-0">React + Bootstrap + Firebase</p>
      </header>

      {/* Ejercicio 1: Lista de productos y carrito */}
      <ProductList />

      <hr className="my-5" />

      {/* Ejercicio 2: Formulario con validaciones y Firestore */}
      <ContactForm />

      <hr className="my-5" />

      {/* Ejercicio 3: Firebase Auth y Firebase Storage */}
      <AuthAndStorage />
    </div>
  );
}

export default App;