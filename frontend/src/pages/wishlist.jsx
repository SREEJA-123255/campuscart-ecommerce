import React, { useContext } from "react";

import { CartContext } from "../context/CartContext";


function Wishlist(){


const {

wishlist,

removeWishlist,

addToCart

} = useContext(CartContext);



return(


<div className="container">



<h1>

{"\u2764\uFE0F"} Wishlist

</h1>




{

wishlist.length === 0

?

<div className="empty-box">


<h2>

{"\u{1F622}"} No Wishlist Items

</h2>


<p>

Add your favourite products to wishlist

</p>


</div>



:



<div className="wishlist-container">


{

wishlist.map(item=>(



<div

className="wishlist-card"

key={item.id}

>



<img

src={item.image}

alt={item.name}

className="product-image"

/>




<h3>

{item.name}

</h3>




<p>

{"\u20B9"} {item.price}

</p>




<p>

{"\u{1F4C2}"} {item.category}

</p>




<p>

{"\u{1F464}"} Seller:

{item.seller}

</p>




<div className="buttons">



<button

onClick={()=>addToCart(item)}

>

{"\u{1F6D2}"} Add Cart

</button>




<button

onClick={()=>removeWishlist(item.id)}

>

{"\u274C"} Remove

</button>



</div>



</div>



))

}



</div>


}



</div>


)

}



export default Wishlist;
