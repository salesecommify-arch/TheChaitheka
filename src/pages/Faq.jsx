import React, {useState} from "react";


const FAQ = () => {


const [open,setOpen] = useState(null);



const faqData = [


{
question:"What happens after franchise tenure?",
answer:
"After completion of the agreed tenure, a fresh agreement can be executed as per applicable franchise terms. For applicable Women Partner offers, renewal benefits will be governed by the final signed agreement."
},



{
question:"What is the monthly brand support fee?",
answer:
"For the standard model: ₹10,000 + GST per month. For eligible Women Partner offers: ₹0 Monthly Brand Support Fee."
},



{
question:"How is exact investment calculated?",
answer:
"Our team first reviews the location and space. A site visit and 3D layout are prepared before providing the final investment estimate."
},



{
question:"What support does the company provide?",
answer:
"Site planning, setup, training, staff guidance, marketing, logistics, SOP, sales support, loyalty system and ongoing operational guidance."
},



{
question:"Is profit guaranteed?",
answer:
"No. Financial projections are indicative only. Actual performance depends on multiple business and market factors."
}



];



return (

<>


<style>{`

.faq-section{


padding:130px 6%;

background:

linear-gradient(
180deg,
#fff8ef,
#f4e5d3
);


}





.faq-header{

text-align:center;

max-width:850px;

margin:auto;

margin-bottom:70px;

}



.faq-tag{


display:inline-block;

background:#9d001b;

color:white;

padding:10px 25px;

border-radius:50px;

font-size:13px;

letter-spacing:3px;

font-weight:800;


}



.faq-header h1{


font-size:65px;

font-weight:900;

margin:25px 0;

color:#111;


}



.faq-header h1 span{


color:#9d001b;


}



.faq-header p{


font-size:19px;

color:#666;

line-height:1.8;


}





.faq-container{


max-width:1000px;

margin:auto;


}



.faq-item{


background:#fff;

margin-bottom:20px;

border-radius:25px;

overflow:hidden;

box-shadow:

0 15px 40px rgba(0,0,0,.08);


}





.faq-question{


padding:30px;

display:flex;

justify-content:space-between;

align-items:center;

cursor:pointer;

font-size:20px;

font-weight:800;

color:#222;


}



.faq-icon{


width:35px;

height:35px;

border-radius:50%;

background:#9d001b;

color:#fff;

display:flex;

align-items:center;

justify-content:center;

font-size:22px;


}




.faq-answer{


padding:0 30px 30px;

color:#555;

font-size:17px;

line-height:1.8;


}





.faq-bottom{


margin-top:80px;

background:#9d001b;

color:#fff;

padding:50px;

border-radius:35px;

text-align:center;


}



.faq-bottom h2{


font-size:40px;

margin-bottom:15px;


}



.faq-bottom p{


font-size:18px;

}



@media(max-width:700px){


.faq-header h1{


font-size:42px;


}



.faq-question{


font-size:17px;

padding:22px;


}



.faq-answer{


font-size:15px;

padding:0 22px 25px;


}



.faq-bottom{


padding:35px 20px;

}



.faq-bottom h2{


font-size:30px;


}


}


`}</style>





<section className="faq-section">






<div className="faq-header">


<span className="faq-tag">
FAQ
</span>


<h1>

Frequently Asked

<br/>

<span>
Questions
</span>

</h1>



<p>

Find answers about franchise tenure,
investment, support and business process.

</p>


</div>








<div className="faq-container">



{

faqData.map((item,index)=>(


<div 
className="faq-item"
key={index}
>



<div

className="faq-question"

onClick={()=>setOpen(open===index ? null : index)}

>


<span>
{item.question}
</span>


<div className="faq-icon">

{
open===index ? "-" : "+"
}

</div>


</div>





{

open===index &&

<div className="faq-answer">

{item.answer}

</div>

}



</div>



))


}



</div>








<div className="faq-bottom">


<h2>
Still Have Questions?
</h2>


<p>

Connect with THE CHAI THEKA franchise team
for detailed guidance.

</p>


</div>






</section>



</>

)

}


export default FAQ;