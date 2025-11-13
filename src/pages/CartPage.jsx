import { useCart } from "../context/CartContext"

export default function CartPage() {

    const { cart, removeFromCart, updQty, cartTotal } = useCart();

    return (
        <>
            <div className="container mt-4">
                <h1 className="mb-4">Shopping Cart</h1>
                <div className="container">
                    <h2 className="mb-3">Your Cart</h2>

                    {cart.length == 0 ? (<div className="alert alert-info">Your cart is empty</div>) :
                        (
                            <>
                                <table className="table table-bordered align-middle">
                                    <thead className="table-light">
                                        <tr>
                                            <th>Product</th>
                                            <th>Price</th>
                                            <th>Qty</th>
                                            <th>Subtotal</th>
                                            <th></th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {cart.map((product) => (
                                            <tr key={product.id}>
                                                <td>{product.name}</td>
                                                <td>{product.price}</td>
                                                <td style={{ width: '100px' }}>
                                                    <input
                                                        className="form-control text-center"
                                                        min="1"
                                                        type="number"
                                                        value={product.qty}
                                                        onChange = {(e) => updQty(product.id, Number(e.target.value))}
                                                    />
                                                </td>
                                                <td>${product.price * product.qty}</td>
                                                <td>
                                                    <button onClick={() => removeFromCart(product.id)} className="btn btn-outline-danger btn-sm">Remove</button>
                                                </td>
                                            </tr>
                                        ))}
                                        
                                    </tbody>
                                </table>
                            </>
                        )
                    }


                    <div className="text-end fw-bold fs-5">Total: ${cartTotal}</div>
                </div>
            </div>
        </>
    )
}