import React from 'react'
import {useParams} from 'react-router-dom'
import cakes from '../components/Data/Cakes'
import donuts from '../components/Data/Donuts'
import pizza from '../components/Data/Pizza'
import burgers from '../components/Data/Burgers'
import hero_cake from '../assets/hero-cake.jpg'
import { useSearchParams } from 'react-router-dom'
function DisplayProducts({cart,setCart}) {
const [searchparams] = useSearchParams();
const val=searchparams.get('Search');
console.log(val)
  const {categoryname} = useParams();
  const styleCard = {
     border: "2px solid",
  height: "350px",
  width: "250px",
  boxSizing: "border-box",
  margin: "10px",
  textAlign: "center",
  borderRadius: "20px",
  boxShadow: "0px 6px 15px rgba(92, 51, 36, 0.15)",
  backgroundColor: "#FFF3E0",
  color: "#5C3324",
  transition: "0.3s",
  overflow: "hidden",
    padding:"15px",
    borderColor:"#5C3324"
  }
  const imageStyle = {
     width: "100%",
  height: "200px",
  objectFit: "cover",
  display: "block",
  borderRadius:"10px"
    
  }
  const contentStyle = {
  padding: "12px",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: "10px",
};
const CartButton = {
    backgroundColor: "#a45d36",
    color: "white",
    padding: "5px 20px",
    borderRadius: "25px",
    width:"100%",
    fontSize: "15px"
}
  const styleParent = {
    display:"grid",
    gridTemplateColumns:"repeat(4,1fr)",
    gap:"30px",
    alignItems:"stretch",
    padding:"30px"
  }
  let data = [];
  if(categoryname === "cakes")
  {
    data=cakes;
  }
  else if(categoryname === "burgers")
  {
    data = burgers;
  }
  else if(categoryname === "donuts")
  {
    data = donuts;
  }
  else if(categoryname === "pizza")
  {
    data = pizza;

  }
  else
  {
    data = [...cakes,...burgers,...donuts,...pizza];
  }
  if(val)
  {
    data = data.filter((x)=>x.name.toLowerCase().includes(val.toLowerCase()));
  }
  
  function cartitems(i)
  {
      // based on id filter
      let obj = data.find((n)=>n.id === (Number)(i));
      // cart some check id
      let exist = cart.some((o)=>o.id == obj.id);
      if(exist)
      {
        alert("Product already added");
      }
      else
      {
        alert("Product added Successfully");
        setCart([...cart,obj]);
      }
  }
  if(data.length == 0)
  {
    return <h1>Product Not Found</h1>
  }
  return (
    
      <div className="parent" style={styleParent}>
        {
          data.map((element)=>(
            
            <div style={styleCard} key={element.id}>
                 <img style={imageStyle}
            src={element.image} 
            alt={element.name} 
            width="200"
        />
        <div style={contentStyle}>
              {/* <h3>{element.id}</h3> */}
              <h3>{element.name}</h3>
              {/* <h3>{element.category}</h3> */}
              <h3 style={{color:"red"}}>₹ {element.price}</h3>
              {/* <h3>{element.description}</h3> */}
              {/* <h3>{element.rating}</h3> */}
             
        <button style = {CartButton} onClick={()=>{cartitems(element.id)}}>🛒 Add to Cart</button>
        </div>
              
            </div>
            
            
          ))
        }
        </div>
    
  )
}

export default DisplayProducts
