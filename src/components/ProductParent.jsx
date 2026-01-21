import React, { useState } from 'react';
import ProductChild from './ProductChild';

function ProductParent() {
    const [products] = useState([
        { id: 1, name: 'Laptop', price: 999, description: 'High performance laptop' },
        { id: 2, name: 'Mouse', price: 29, description: 'Wireless mouse' },
        { id: 3, name: 'Teclado', price: 59, description: 'Mechanical keyboard' },
        { id: 4, name: 'Monitor', price: 199, description: '24 inch monitor' },
    ]);

    const [cart, setCart] = useState([]);

    // Callback para recibir notificaciones del hijo
    const handleAddToCart = (product) => {
        setCart((prevCart) => [...prevCart, product]);
        alert(`${product.name} agregado al carrito!`);
    };

    const total = cart.reduce((sum, item) => sum + item.price, 0);

    return (
        <div className="container mt-4">
            <h2>Catálogo de Productos</h2>
            <div className="row">
                {products.map((product) => (
                    <ProductChild
                        key={product.id}
                        product={product}
                        onAdd={handleAddToCart}
                    />
                ))}
            </div>

            <div className="mt-5 p-3 border rounded bg-light">
                <h3>Carrito de Compras</h3>
                <p>Cantidad de ítems: {cart.length}</p>
                <ul className="list-group mb-3">
                    {cart.map((item, index) => (
                        <li key={index} className="list-group-item">
                            {item.name} - ${item.price}
                        </li>
                    ))}
                </ul>
                <h4>Total: ${total}</h4>
            </div>
        </div>
    );
}

export default ProductParent;
