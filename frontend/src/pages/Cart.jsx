import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";

import { CartContext } from "../context/CartContext";


function Cart(){


const {

cart,

removeFromCart,

increaseQuantity,

decreaseQuantity

} = useContext(CartContext);



const navigate = useNavigate();




const total = cart.reduce(

(sum,item)=>

sum + (item.price * item.quantity),

0

);




return(


<div className="container">



<h1>

{"\u{1F6D2}"} My Cart

</h1>




{

cart.length===0

?

<div className="empty-box">


<h2>

{"\u{1F622}"} Cart is Empty

</h2>


<p>

Add products to continue shopping

</p>


</div>



:



<div className="cart-container">



{

cart.map(item=>(



<div

className="cart-card"

key={item.id}

>



<img

src={item.image}

alt={item.name}

className="product-image"

/>




<div className="cart-details">



<h3>

{item.name}

</h3>




<p>

{"\u20B9"} {item.price}

</p>



<p>

Quantity:

{item.quantity}

</p>




<div className="quantity-buttons">



<button

onClick={()=>decreaseQuantity(item.id)}

>

{"\u2796"}

</button>




<span>

{item.quantity}

</span>




<button

onClick={()=>increaseQuantity(item.id)}

>

{"\u2795"}

</button>



</div>





<button

onClick={()=>removeFromCart(item.id)}

>


{"\u274C"} Remove


</button>



</div>



</div>



))

}





<div className="cart-summary">



<h2>

Total:

{"\u20B9"} {total}

</h2>




<button

onClick={()=>navigate("/checkout")}

>


{"\u27A1\uFE0F"} Continue to Checkout


</button>



</div>



</div>


}



</div>


)

}



export default Cart;