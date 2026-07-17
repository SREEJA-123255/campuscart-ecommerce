import React, { useContext } from "react";
import { Link } from "react-router-dom";

import { CartContext } from "../context/CartContext";


function ProductCard({ product }) {
  const id = product._id || product.id;

  const {
    addToCart,
    addWishlist
  } = useContext(CartContext);



  return (

    <div className="product-card">


      <img

        src={product.image}

        alt={product.name}

        className="product-image"

      />



      <h3>

        {product.name}

      </h3>



      <p>

        {"\u20B9"} {product.price}

      </p>



      <p>

        {"\u{1F4C2}"} Category: {product.category}

      </p>



      <p>

        {"\u{1F464}"} Seller: {product.seller || "College"}

      </p>



      <div className="buttons">



        <button

          onClick={() => addToCart(product)}

        >

          {"\u{1F6D2}"} Add Cart

        </button>




        <button

          onClick={() => addWishlist(product)}

        >

          {"\u2764\uFE0F"} Wishlist

        </button>



      </div>



      <Link

        to={`/product/${id}`}

      >

        <button className="details-btn">

          {"\u{1F50D}"} View Details

        </button>


      </Link>



    </div>

  );

}



export default ProductCard;
