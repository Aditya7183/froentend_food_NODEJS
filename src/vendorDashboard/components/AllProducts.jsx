// import React,{useState, useEffect} from 'react'
// import { API_URL } from '../data/apiPath';

// const AllProducts=()=>{
//     const [products, setProducts]=useState([]);
//     const productsHandler=async()=>{
//        const firmId =localStorage.getItem('firmId');
//        try {
//             const response =await fetch(`${API_URL}/product/${firmId}/products`)
//             const newProductData =await response.json();
//             setProducts(newProductData.products);
//             console.log(newProductData);
//        } catch (error) {
//          console.log("failed to fetch products",error);
//          alert('failed to fetch products')
//        }
//     }

//     useEffect(()=>{
//            productsHandler()
//            console.log("this is useffect")
//     }, [])

//     const deleteProductById =async(productId)=>{
//         try {
//             const response =await fetch(`${API_URL}/product/${productId}`,{
//                 method:'DELETE'
//             })
//             if(response.ok){
//                 setProducts(products.filter(product=>product._id !== productId ));
//                 confirm("are you sure, you want to delete?")
//                 alert("Product deleted successfully")
//             }
//         } catch (error) {
//             console.error('Failed to delete product');
//             alert('Failed to delete product')
//         }
//     }
//     return(
//         <div>
//             {products.length === 0 ? (
//                <p>No products added</p>
//             ):(
//                 <table className="product-table">
//                    <thead>
//                        <tr>
//                            <th>Product Name</th>
//                            <th>Price</th>
//                            <th>Image</th>
//                            <th>Delete</th>
//                        </tr>
//                    </thead>
//                   <tbody>
//                      {products.map((item)=>{
//                         return (
//                             <>
//                                  <tr key ={item._id}>
//                                     <td>{item.productName}</td>
//                                     <td>{item.price}</td>
                                    
//                                     <td>
//                                           {item.image &&(
//                                             <img src={`${API_URL}/uploads/${item.image}`}
//                                             alt={item.productName} 
//                                             style={{width :'50px', height :'50px'}}
//                                             />
//                                           )}
//                                     </td>
//                                     <td>
//                                         <button onClick={()=>deleteProductById(item._id)}>Delete</button>
//                                     </td>
//                                  </tr>
                            
//                             </>
//                         )
//                      })}
//                   </tbody>

//                 </table>
//             )}
//         </div>
//     )
// }

// export default AllProducts

import React, { useState, useEffect } from 'react'
import { API_URL } from '../data/apiPath';

const AllProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const productsHandler = async () => {
    const firmId = localStorage.getItem('firmId');

    if (!firmId) {
      console.error("❌ No firmId found in localStorage");
      setProducts([]); // keep it safe
      setLoading(false);
      return;
    }

    try {
      const response = await fetch(`${API_URL}/product/${firmId}/products`);
      const newProductData = await response.json();

      if (response.ok) {
        setProducts(newProductData.products || []);
      } else {
        console.error("API error:", newProductData);
        setProducts([]);
      }
    } catch (error) {
      console.log("❌ failed to fetch products", error);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    productsHandler();
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      {!products  ? (
        <p>No products added</p>
      ) : (
        <table className="product-table">
          <thead>
            <tr>
              <th>Product Name</th>
              <th>Price</th>
              <th>Image</th>
              <th>Delete</th>
            </tr>
          </thead>
          <tbody>
            {products.map((item) => (
              <tr key={item._id}>
                <td>{item.productName}</td>
                <td>{item.price}</td>
                <td>
                  {item.image && (
                    <img
                      src={`${API_URL}/uploads/${item.image}`}
                      alt={item.productName}
                      style={{ width: '50px', height: '50px' }}
                    />
                  )}
                </td>
                <td>
                  <button onClick={() => deleteProductById(item._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );

  async function deleteProductById(productId) {
    try {
      const response = await fetch(`${API_URL}/product/${productId}`, {
        method: 'DELETE'
        
      });

      if (response.ok) {
        setProducts(products.filter((p) => p._id !== productId));
        alert("Product deleted successfully");
      } else {
        alert("Failed to delete product");
      }
    } catch (error) {
      console.error('❌ Failed to delete product', error);
      alert('Failed to delete product');
    }
  }
};

export default AllProducts;
