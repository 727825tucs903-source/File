import React from "react";


function Productcart {
    const products =[
        {id:1,name:"Diary milk",price:10},
        {id:2,name:"Ferraro Rocher",price:240},
        {id:3,name:"Kinder joy",price:40},
    ]

    id=1,2,3

    return(
        <>
        {products.map}
        <div key={pro,id}>
            {pro.name} : ₹ {pro.price}
            <button>Add to Cart</button>
        </div>
    
        </>
    )
}
