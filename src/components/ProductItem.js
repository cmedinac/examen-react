import React from 'react';

// Componente Hijo estilizado con Bootstrap
function ProductItem(props) {
  const { producto, agregarAlCarrito } = props;

  return (
    <div className="col-md-4 mb-3">
      <div className="card h-100 shadow-sm">
        <div className="card-body d-flex flex-column justify-content-between">
          <div>
            <h5 className="card-title">{producto.nombre}</h5>
            <p className="card-text text-muted">Precio: ${producto.precio}</p>
          </div>
          <button
            className="btn btn-primary w-100 mt-2"
            onClick={() => agregarAlCarrito(producto)}
          >
            Agregar al carrito
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductItem;