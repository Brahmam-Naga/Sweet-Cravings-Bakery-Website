function Cart({cart,setCart})
{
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
    backgroundColor: "green",
    color: "white",
    padding: "5px 20px",
    borderRadius: "25px",
    width:"100%",
    fontSize: "15px"
}
const priceDiv = {
    border:"2px solid",
    height:"auto",
    width:"350px",
    borderRadius:"20px"
}
  const styleParent = {
    display:"grid",
    gridTemplateColumns:"repeat(4,1fr)",
    gap:"30px",
    alignItems:"stretch",
    padding:"30px"
  }
  function deletecart(id)
  {
    let updateCart = cart.filter((element)=>{
        return element.id != id
    })
    setCart(updateCart)
  }
  const Total_Price = cart.reduce((total,element)=>{
    return total + element.price
  },0)
    return (
    <>
      <div className="parent" style={styleParent}>
        {
          cart.map((element,index)=>(
            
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
             
        <button onClick={()=>{deletecart(element.id)}}>Delete from cart</button>
        </div>
              
            </div>
            
            
          ))
        }
       
        </div>
        <div >
            
            <h3>Total Bill Amount:{Total_Price}</h3>

        </div>
        
    </>   
    
  )
    
}
export default Cart;

