import React, { useState } from "react";

export default function CalculationEx() {
  const [items, setItems] = useState([
    { item: "Cream", price: 750, quantity: 1 },
    { item: "Soap", price: 300, quantity: 0 },
    { item: "FaceWash", price: 550, quantity: 2 },
    { item: "Shampoo", price: 480, quantity: 1 },
  ]);

  

  return (
    <div style={{marginLeft:"60px" }}>
      <h2 style={{color:"blue"}}>Item Price Calculator</h2>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <th>
          <tr style={{color:"maroon"}}>
            <th style={{ border: "1px solid #ccc", padding: 8 }}>Item</th>
            <th style={{ border: "1px solid #ccc", padding: 8 }}>Price (LKR)</th>
            <th style={{ border: "1px solid #ccc", padding: 8 }}>Quantity</th>
          </tr>
        
        <tbody>
          {items.map((it,idx) => (
            <tr key={idx}>
              <td style={{ border: "1px solid #ccc", padding: 7 ,color:"green"}}>{it.item}</td>
              <td style={{ border: "1px solid #ccc", padding: 7 ,color:"green"}}>{it.price}</td>
              <td style={{ border: "1px solid #ccc", padding: 7 ,color:"green"}}>
                <input
                  type="number"
                  value={it.quantity}
                  onChange={e =>
                    handleQuantityChange(idx, parseInt(e.target.value, 10) || 0)
                  }
                  style={{ width: "60px" }}
                />
              </td>
            </tr>
          ))}
        </tbody>
        </th>
      </table>

       <div >
        <button  style={{color:"white" ,backgroundColor:"maroon",marginTop:"20px", height:"27px",fontSize:"15px", width:"130px",borderRadius:"8px"}}>
          Calculate Total
        </button>
      </div>

      <div style={{ marginTop: 20, fontSize: "19px", fontWeight: "bold",color:"blue"}}>
        Total: (LKR)
      </div>
    </div>
  );
}

