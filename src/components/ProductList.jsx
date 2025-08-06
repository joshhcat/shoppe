// import { useEffect, useState } from "react";
// import {
//   getAllProducts,
//   deleteProduct,
//   updateProductQuantity,
// } from "../services/productService";
// import { ProductForm } from "./ProductForm";
// import "./productlist.css";
// import { useCart } from "../context/CartContext"; // ✅ fixed casing

// export function ProductList({ onAddToCart }) {
//   const [products, setProducts] = useState([]);
//   const [editing, setEditing] = useState(null);
//   const [showModal, setShowModal] = useState(false);
//   const [showCartAlert, setShowCartAlert] = useState(false);
//   const [addedProductName, setAddedProductName] = useState("");

//   const { dispatch } = useCart();

//   const load = async () => {
//     const items = await getAllProducts();
//     setProducts(items);
//     setEditing(null);
//     setShowModal(false);
//   };

//   useEffect(() => {
//     load();
//   }, []);

//   const handleEdit = (product) => {
//     setEditing(product);
//     setShowModal(true);
//   };

//   const handleDelete = async (id) => {
//     await deleteProduct(id);
//     load();
//   };

//   const handleAddToCart = async (product) => {
//     if (product.quantity <= 0) {
//       alert("Product is out of stock.");
//       return;
//     }

//     if (onAddToCart) onAddToCart(product);
//     dispatch({ type: "ADD_TO_CART", product });

//     await updateProductQuantity(product.id, product.quantity - 1);

//     setAddedProductName(product.name);
//     setShowCartAlert(true);
//     setTimeout(() => setShowCartAlert(false), 1500);
//   };

//   return (
//     <div className="product-list-container">
//       <h2>{editing ? "Edit Product" : "New Product"}</h2>

//       <button
//         onClick={() => {
//           setEditing(null);
//           setShowModal(true);
//         }}
//       >
//         ➕ Add New Product
//       </button>

//       {showCartAlert && (
//         <div className="alert">
//           ✅ Added <strong>{addedProductName}</strong> to cart!
//         </div>
//       )}

//       {showModal && (
//         <div className="modal-overlay" onClick={() => setShowModal(false)}>
//           <div className="modal-content" onClick={(e) => e.stopPropagation()}>
//             <ProductForm
//               existing={editing}
//               onSaved={load}
//               onClose={() => setShowModal(false)}
//             />
//           </div>
//         </div>
//       )}

//       <div className="product-grid">
//         {products.map((p) => (
//           <div className="product-card" key={p.id}>
//             {p.image && (
//               <img
//                 src={p.image}
//                 alt={p.name}
//                 style={{ width: "150px", objectFit: "cover" }}
//               />
//             )}
//             <div style={{ flex: 1 }}>
//               <strong>{p.name}</strong> — ${p.price}
//               <p>{p.quantity}</p>
//               <p>{p.description}</p>
//               <small>{p.details}</small>
//               <div className="product-buttons">
//                 <button onClick={() => handleEdit(p)}>Edit</button>
//                 <button onClick={() => handleDelete(p.id)}>Delete</button>
//                 <button onClick={() => handleAddToCart(p)}>
//                   Add to Cart 🛒
//                 </button>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

import { useEffect, useState } from "react";
import {
  getAllProducts,
  deleteProduct,
  updateProductQuantity,
} from "../services/productService";
import { ProductForm } from "./ProductForm";
import "./productlist.css";
import { useCart } from "../context/CartContext";

export function ProductList({ onAddToCart }) {
  const [products, setProducts] = useState([]);
  const [editing, setEditing] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [showCartAlert, setShowCartAlert] = useState(false);
  const [addedProductName, setAddedProductName] = useState("");

  const { dispatch } = useCart();

  const load = async () => {
    const items = await getAllProducts();
    setProducts(items);
    setEditing(null);
    setShowModal(false);
  };

  useEffect(() => {
    load();
  }, []);

  const handleEdit = (product) => {
    setEditing(product);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    await deleteProduct(id);
    load();
  };

  const handleAddToCart = async (product) => {
    if (product.quantity <= 0) {
      alert("Product is out of stock.");
      return;
    }

    if (onAddToCart) onAddToCart(product);
    dispatch({ type: "ADD_TO_CART", product });

    await updateProductQuantity(product.id, product.quantity - 1);

    setAddedProductName(product.name);
    setShowCartAlert(true);
    setTimeout(() => setShowCartAlert(false), 1500);
  };

  return (
    <div className="container my-4">
      <h2>{editing ? "Edit Product" : "New Product"}</h2>

      <button
        className="btn btn-warning mb-3"
        onClick={() => {
          setEditing(null);
          setShowModal(true);
        }}
      >
        ➕ Add New Product
      </button>

      {showCartAlert && (
        <div className="alert alert-success" role="alert">
          ✅ Added <strong>{addedProductName}</strong> to cart!
        </div>
      )}

      {showModal && (
        <div
          className="modal d-block"
          tabIndex="-1"
          role="dialog"
          style={{ background: "rgba(0,0,0,0.5)" }}
          onClick={() => setShowModal(false)}
        >
          <div
            className="modal-dialog"
            role="document"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-content p-3">
              <ProductForm
                existing={editing}
                onSaved={load}
                onClose={() => setShowModal(false)}
              />
            </div>
          </div>
        </div>
      )}

      <div className="row">
        {products.map((p) => (
          <div className="col-md-4 mb-4" key={p.id}>
            <div className="card h-100 shadow-sm">
              {p.image && (
                <img
                  src={p.image}
                  className="card-img-top"
                  alt={p.name}
                  style={{ height: "200px", objectFit: "cover" }}
                />
              )}
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{p.name}</h5>
                <p className="card-text">${p.price}</p>
                <p className="card-text">{p.description}</p>
                <p className="card-text text-muted">{p.details}</p>
                <p className="text-primary">Stock: {p.quantity}</p>
                <div className="mt-auto d-grid gap-2">
                  <button
                    className="btn btn-outline-secondary btn-sm"
                    onClick={() => handleEdit(p)}
                  >
                    ✏️ Edit
                  </button>
                  <button
                    className="btn btn-outline-danger btn-sm"
                    onClick={() => handleDelete(p.id)}
                  >
                    🗑️ Delete
                  </button>
                  <button
                    className="btn btn-warning btn-sm"
                    onClick={() => handleAddToCart(p)}
                    disabled={p.quantity <= 0}
                  >
                    🛒 Add to Cart
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
