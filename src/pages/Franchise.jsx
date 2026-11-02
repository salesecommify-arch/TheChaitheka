import React from "react";


const Franchise = () => {


return (

<>


<style>{`

.franchise-section{

    padding:130px 6%;

    background:
    linear-gradient(
        180deg,
        #fff8ef,
        #f4e5d3
    );

}




.franchise-title{

    text-align:center;

    margin-bottom:70px;

}




.franchise-title span{

    display:inline-block;

    color:#9d001b;

    font-size:13px;

    font-weight:900;

    letter-spacing:4px;

}



.franchise-title h2{

    font-size:58px;

    font-weight:900;

    margin:15px 0;

    color:#151515;

}




.franchise-grid{

    max-width:1300px;

    margin:auto;

    display:grid;

    grid-template-columns:repeat(2,1fr);

    gap:35px;

}




.franchise-card{


    background:#ffffff;

    padding:45px;

    border-radius:35px;

    position:relative;

    overflow:hidden;


    box-shadow:

    0 20px 50px rgba(0,0,0,.08);


    border:1px solid rgba(157,0,27,.10);


    transition:.35s;

}




.franchise-card:hover{

    transform:translateY(-10px);

    box-shadow:

    0 30px 70px rgba(0,0,0,.15);

}




.franchise-card::before{

    content:"";

    position:absolute;

    top:0;

    left:0;

    width:100%;

    height:7px;

    background:#9d001b;

}




.franchise-card h3{

    font-size:32px;

    font-weight:900;

    color:#9d001b;

    margin-bottom:30px;

    line-height:1.2;

}





.franchise-card p{

    color:#555;

    font-size:17px;

    line-height:1.8;

}





.detail{


    display:flex;

    justify-content:space-between;

    align-items:center;

    padding:15px 18px;

    margin:10px 0;

    background:#faf5ed;

    border-radius:12px;

}



.detail strong{

    color:#222;

    font-size:15px;

}



.detail span{

    color:#111;

    font-weight:800;

    text-align:right;

}





/* WOMEN OFFER */


.highlight{


    background:

    linear-gradient(

        145deg,

        #9d001b,

        #5a0010

    );

    color:#fff;

}



.highlight::before{

    background:#ffc107;

}



.highlight h3{

    color:#fff;

}



.highlight .detail{

    background:rgba(255,255,255,.15);

}



.highlight .detail strong,

.highlight .detail span{

    color:#fff;

}






/* BENEFITS */


.benefits{


    margin-top:30px;

    background:rgba(255,255,255,.12);

    padding:25px;

    border-radius:20px;

}



.benefits h4{

    font-size:20px;

    margin-bottom:15px;

}



.benefits ul{

    padding:0;

}



.benefits li{

    list-style:none;

    margin:15px 0;

    font-size:15px;

}



.benefits li::before{

    content:"✓";

    color:#ffc107;

    font-weight:900;

    margin-right:12px;

}





/* FULL CARDS */


.full-card{

    grid-column:span 2;

}



.full-card h3{

    display:flex;

    align-items:center;

    gap:12px;

}



.full-card h3::before{

    content:"☕";

    font-size:35px;

}





.note{


    margin-top:25px;


    padding:15px 20px;


    background:#fff2db;


    border-left:5px solid #9d001b;


    border-radius:12px;


    font-size:14px!important;


    color:#555!important;

}





/* MOBILE */


@media(max-width:900px){


.franchise-grid{

    grid-template-columns:1fr;

}



.full-card{

    grid-column:span 1;

}



.franchise-title h2{

    font-size:40px;

}


}




@media(max-width:600px){


.franchise-section{

    padding:60px 20px;

}



.franchise-card{

    padding:30px 20px;

}



.franchise-card h3{

    font-size:25px;

}



.detail{

    flex-direction:column;

    align-items:flex-start;

    gap:6px;

}



.detail span{

    text-align:left;

}


}


`}</style>





<section className="franchise-section">





<div className="franchise-title">

<span>
FRANCHISE MODELS
</span>


<h2>
Choose Your Business Format
</h2>


</div>





<div className="franchise-grid">





{/* STANDARD */}


<div className="franchise-card">


<h3>
STANDARD CAFÉ FRANCHISE
</h3>



<div className="detail">
<strong>Area</strong>
<span>200–400 Sq. Ft.</span>
</div>


<div className="detail">
<strong>Total Investment</strong>
<span>₹13.50 Lakh – ₹15.50 Lakh</span>
</div>


<div className="detail">
<strong>Brand Setup & License Fee</strong>
<span>₹4,00,000</span>
</div>


<div className="detail">
<strong>Franchise Tenure</strong>
<span>7 Years</span>
</div>


<div className="detail">
<strong>Monthly Brand Support Fee</strong>
<span>₹10,000 + GST</span>
</div>


<div className="detail">
<strong>Break-Even Period</strong>
<span>14–16 Months*</span>
</div>



<p className="note">

Additional Area:
Above 400 Sq. Ft. — ₹1,850 per Sq. Ft.

</p>


</div>







{/* WOMEN */}


<div className="franchise-card highlight">


<h3>
WOMEN'S SPECIAL FRANCHISE OFFER
</h3>




<div className="detail">
<strong>Area</strong>
<span>200–400 Sq. Ft.</span>
</div>


<div className="detail">
<strong>Total Investment</strong>
<span>₹13.50 Lakh – ₹15.50 Lakh</span>
</div>


<div className="detail">
<strong>Brand Setup Fee</strong>
<span>₹4,00,000 Refundable*</span>
</div>


<div className="detail">
<strong>Franchise Tenure</strong>
<span>10 Years</span>
</div>


<div className="detail">
<strong>Monthly Support Fee</strong>
<span>₹0</span>
</div>





<div className="benefits">


<h4>
Women Partner Benefits
</h4>


<ul>

<li>
Refundable Brand Setup & License Fee*
</li>

<li>
No Monthly Brand Support Fee
</li>

<li>
10-Year Franchise Tenure
</li>

<li>
Complete Setup & Operational Support
</li>

</ul>



</div>



</div>









{/* XPRESS */}


<div className="franchise-card full-card">


<h3>
XPRESS MODEL
</h3>



<p>

Compact quick-service format designed for smaller locations
and takeaway-focused operations.

</p>



<p>

<b>
Key Features:
</b>

<br/>

Compact Setup • Limited Menu • Quick Service •
Lower Operating Complexity • Takeaway Focus • Standard SOP

</p>




<p className="note">

Detailed investment depends on final location,
area and approved format.

</p>


</div>









{/* DINE */}


<div className="franchise-card full-card">


<h3>
DINE MODEL
</h3>



<p>

Complete café format designed for larger spaces with expanded
seating, menu and customer experience.

</p>




<p className="note">

Investment depends on area, location,
civil condition and final approved design.

</p>



</div>





</div>



</section>


</>

)

}


export default Franchise;