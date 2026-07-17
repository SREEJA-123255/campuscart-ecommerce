import React, { useContext, useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getProductById } from "../services/api";
import { CartContext } from "../context/CartContext";


function ProductDetails() {


const { id } = useParams();
const navigate = useNavigate();
const [product, setProduct] = useState(null);
const [loading, setLoading] = useState(true);

const {
addToCart,
addWishlist
} = useContext(CartContext);

useEffect(() => {
  const fetchProduct = async () => {
    try {
      const data = await getProductById(id);
      setProduct(data.product);
    } catch (err) {
      console.error("Failed to load product:", err);
    } finally {
      setLoading(false);
    }
  };
  fetchProduct();
}, [id]);

if (loading) {
  return (
    <div className="container">
      <h2>Loading product details...</h2>
    </div>
  );
}

if(!product){
return(
  <div className="container">
    <h2>{"\u274C"} Product Not Found</h2>
  </div>
);
}

return(


<div className="details-container">



<div className="details-card">



<img

src={product.image}

alt={product.name}

className="details-image"

/>



<div className="details-info">



<h1>

{product.name}

</h1>



<h2>

{"\u20B9"} {product.price}

</h2>



<p>

{"\u{1F4C2}"} Category:

{product.category}

</p>



<p>

{"\u{1F464}"} Seller:

{product.seller || "College"}

</p>



<p>

{"\u2705"} Condition:

{product.condition || "Good"}

</p>



<p>

{product.description}

</p>



<h3>

{"\u{1F4CD}"} Pickup Available

</h3>



<select>

<option>

{"\u{1F4DA}"} College Library

</option>


<option>

{"\u{1F3EB}"} Main Gate

</option>


<option>

{"\u{1F3E0}"} Hostel Block

</option>


<option>

{"\u2615"} Canteen Area

</option>

</select>



<div className="details-buttons">



<button

onClick={()=>addToCart(product)}

>

{"\u{1F6D2}"} Add Cart

</button>




<button

onClick={()=>addWishlist(product)}

>

{"\u2764\uFE0F"} Wishlist

</button>




<button

onClick={()=>navigate("/cart")}

>

{"\u{1F9FE}"} Go Cart

</button>



</div>



</div>



</div>



</div>


)

}


export default ProductDetails;
