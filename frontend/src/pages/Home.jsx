import React from "react";
import { Link } from "react-router-dom";


function Home(){

return(

<div className="home">


{/* Hero */}

<section className="hero">


<div className="hero-content">


<div className="tag">

{"\u{1F393}"} Student Marketplace

</div>



<h1>

CampusCart

</h1>



<h2>

Buy & Sell Within Your Campus

</h2>



<p>

A trusted platform for students to buy and sell
second-hand books, gadgets and hostel essentials.

</p>



<div className="home-buttons">


<Link to="/products">

<button>

{"\u{1F6D2}"} Browse Products

</button>

</Link>



<Link to="/add-product">

<button className="secondary-btn">

{"\u2795"} Sell Item

</button>

</Link>


</div>


</div>


</section>







{/* Categories */}


<section className="categories">


<h2>

Explore Categories

</h2>



<div className="category-container">


<div className="category-card">

<div className="icon">

{"\u{1F4DA}"}

</div>

<h3>

Books

</h3>

<p>

Books, notes and study materials.

</p>

</div>




<div className="category-card">

<div className="icon">

{"\u{1F4BB}"}

</div>

<h3>

Gadgets

</h3>

<p>

Laptops, calculators and accessories.

</p>

</div>




<div className="category-card">

<div className="icon">

{"\u{1F3E0}"}

</div>

<h3>

Hostel Essentials

</h3>

<p>

Tables, chairs and daily needs.

</p>

</div>



</div>


</section>







{/* Features */}


<section className="features">


<div className="feature-card">

<h3>

{"\u26A1"} Easy Buying

</h3>

<p>

Find products from campus students.

</p>

</div>




<div className="feature-card">

<h3>

{"\u{1F91D}"} Trusted Community

</h3>

<p>

Connect safely with your college.

</p>

</div>




<div className="feature-card">

<h3>

{"\u{1F4CD}"} Easy Pickup

</h3>

<p>

Choose convenient pickup points.

</p>

</div>



</section>





</div>

)

}


export default Home;