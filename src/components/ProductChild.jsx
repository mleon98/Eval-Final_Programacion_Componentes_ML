import React from 'react';

function ProductChild({ product, onAdd }) {
    return (
        <div className="col-md-4 mb-3">
            <div className="card h-100">
                <div className="card-body">
                    <h5 className="card-title">{product.name}</h5>
                    <p className="card-text">${product.price}</p>
                    <p className="card-text">{product.description}</p>
                    <button
                        className="btn btn-primary"
                        onClick={() => onAdd(product)}
                    >
                        Agregar al Carrito
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ProductChild;
