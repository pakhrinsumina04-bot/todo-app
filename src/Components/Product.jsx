const Product = ({ name, price, available})=> {
  return(
    <div
    // style={{
    //   border: "3px solid black",
    //   margin: "11px",
    //   padding: "11px",
    //   backgroundColor: available? "green": "red",

    // }}
    >
  
           <p className="text-pink-800">ProductName: {name}</p>
      <p>Price: {price}</p>
             <p>Available: {available? "Yes": "No"}</p>
    </div>
  )
}

export default Product;
