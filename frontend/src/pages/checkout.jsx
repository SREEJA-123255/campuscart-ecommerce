import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";

import { CartContext } from "../context/CartContext";


function Checkout(){


const {

cart

}=useContext(CartContext);



const navigate = useNavigate();



const [user,setUser]=useState({

name:"",

phone:""

});



const [pickup,setPickup]=useState("");




const pickupPoints=[

"\u{1F4DA} College Library",

"\u{1F3EB} Main Gate",

"\u{1F3E0} Hostel Block",

"\u2615 Canteen Area"

];





const total = cart.reduce(

(sum,item)=>

sum + (item.price * item.quantity),

0

);





const confirmOrder=()=>{


if(

user.name===""

||

user.phone===""

||

pickup===""

){


alert(

"Please complete all details"

);


return;

}



// Prepare order data for OrderSummary
const order={


customer:user,

pickupPoint:pickup,

items:cart,

total:total,

date:new Date().toLocaleDateString()


};



localStorage.setItem(

"order",

JSON.stringify(order)

);



navigate("/summary");


};





return(


<div className="checkout-container">



<h1>

{"\u{1F6D2}"} CampusCart Checkout

</h1>



<div className="checkout-card">



<h2>

{"\u{1F464}"} Student Details

</h2>



<input

type="text"

placeholder="Student Name"

value={user.name}

onChange={(e)=>

setUser({

...user,

name:e.target.value

})

}

/>





<input

type="number"

placeholder="Phone Number"

value={user.phone}

onChange={(e)=>

setUser({

...user,

phone:e.target.value

})

}

/>





<h2>

{"\u{1F4CD}"} Select Pickup Point

</h2>



<select

value={pickup}

onChange={(e)=>

setPickup(e.target.value)

}

>


<option>

Choose Pickup Location

</option>



{

pickupPoints.map(point=>(


<option

key={point}

>

{point}

</option>


))

}

</select>





<h2>

{"\u{1F6CD}\uFE0F"} Order Items

</h2>



{

cart.map(item=>(


<div

className="mini-product"

key={item.id}

>


<p>

{item.name}

</p>


<p>

{"\u20B9"} {item.price}

×

{item.quantity}

</p>



</div>


))

}





<h2>

Total:

{"\u20B9"} {total}

</h2>





<button

onClick={confirmOrder}

>


{"\u{1F680}"} Confirm Order


</button>



</div>



</div>


)

}



export default Checkout;
