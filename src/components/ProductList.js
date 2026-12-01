import React from 'react';
import ProductItem from './ProductItem';

// Componente Padre estilizado con Bootstrap
class ProductList extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      productos: [
        { id: 1, nombre: 'Mouse Inalámbrico', precio: 15000 },
        { id: 2, nombre: 'Teclado Mecánico', precio: 35000 },
        { id: 3, nombre: 'Audífonos Gamer', precio: 25000 }
      ],
      carrito: []
    };

    this.handleAgregarAlCarrito = this.handleAgregarAlCarrito.bind(this);
    this.handleVaciarCarrito = this.handleVaciarCarrito.bind(this);
  }

  handleAgregarAlCarrito(producto) {
    this.setState({
      carrito: [...this.state.carrito, producto]
    });
  }

  handleVaciarCarrito() {
    this.setState({
      carrito: []
    });
  }

  render() {
    const total = this.state.carrito.reduce((suma, item) => suma + item.precio, 0);

    return (
      <div className="my-4">
        <h2 className="mb-3">Ejercicio 1: Lista de Productos</h2>

        <div className="row">
          {this.state.productos.map((producto) => (
            <ProductItem
              key={producto.id}
              producto={producto}
              agregarAlCarrito={this.handleAgregarAlCarrito}
            />
          ))}
        </div>

        <div className="card mt-3 shadow-sm">
          <div className="card-body">
            <h4 className="card-title">
              Carrito de Compras{' '}
              <span className="badge bg-secondary">{this.state.carrito.length}</span>
            </h4>

            {this.state.carrito.length === 0 ? (
              <p className="text-muted mb-0">El carrito está vacío.</p>
            ) : (
              <div>
                <ul className="list-group list-group-flush mb-3">
                  {this.state.carrito.map((item, index) => (
                    <li key={index} className="list-group-item d-flex justify-content-between">
                      <span>{item.nombre}</span>
                      <strong>${item.precio}</strong>
                    </li>
                  ))}
                </ul>
                <div className="d-flex justify-content-between align-items-center">
                  <h5 className="mb-0">Total a pagar: ${total}</h5>
                  <button className="btn btn-outline-danger btn-sm" onClick={this.handleVaciarCarrito}>
                    Vaciar carrito
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }
}

export default ProductList;