// import React,{useState} from "react";
// import { API_URL} from '../../data/apiPath'

// const AddProduct=()=>{
//     const [productName, setProductName]=useState("");
//     const [price, setPrice]=useState("");
//     const [category, setCategory]=useState("");
//     const [bestSeller, setBestSeller]=useState(false);
//     const [image, setImage]=useState(null);
//     const [description, setDescription]=useState("");

//     const handleCategoryChange=(event)=>{
//          const value =event.target.value;
//          if(category.includes(value)){
//             setCategory(category.filter((item)=> item !== value));
//          }else{
//             setCategory([...category,value])
//          }
//     }

//     const handleBestSeller =(event)=>{
//         const value =event.target.value === 'true';
//         setBestSeller(value);
//     }

//       const handleImageUpload=(event)=>{
//         const selectedImage =event.target.files[0];
//         setImage(selectedImage)
//     }



//     const handleAddProduct=async(e)=>{
//         e.preventDefault()
//         try {
//             const loginToken =localStorage.getItem('loginToken');
//             const firmId =localStorage.getItem('firmId');

//             if(!loginToken || !firmId){
//                 console.error("user not authenticated")
//             }

//              const formData =new FormData();
//             formData.append('productName',productName);
//             formData.append('price',price);
//             formData.append('description',description);
//             formData.append('image',image)

//             category.forEach((value)=>{
//                 formData.append('category',value)
//             });
           
//          const response =await fetch(`${API_URL}/product/add-product/${firmId}`,{
//             method:'POST',
//             body:formData
//          })
//          const data =await response.json()

//          if(response.ok){
//             alert('product added succesfully')
//          }
 

//         } catch (error) {
//             console.log(data.message);
//             alert('failed to add product')
//         }

//     }

// return(
//      <div className="firmSection">
//           <form className="tableForm" onSubmit={handleAddProduct}>
//                 <h2>Add Product</h2>
//                 <label>Product Name</label>
//                 <input type="text" value={productName} onChange={(e)=>setProductName(e.target.value)} />
//                 <label>Price</label>
//                 <input type="text" value={price} onChange={(e)=>setPrice(e.target.value)} />

//                   <div className="checkInp">
                   
//                     <label>Category</label>
//                     <div className="inputsContainer">
//                         <div className="checkBoxContainer">
//                         <label>Veg</label>
//                         <input type="checkbox" value="veg" checked={category.includes('veg')} onChange={handleCategoryChange}/>
//                     </div>
//                     <div className="checkBoxContainer">
//                         <label>Non-Veg</label>
//                         <input type="checkbox" value="non-veg" checked={category.includes('non-veg')} onChange={handleCategoryChange}/>
//                     </div>
//                     </div>

//                 </div>
//                   <div className="checkInp">
                   
//                     <label>Best Seller</label>
//                     <div className="inputsContainer">
//                         <div className="checkBoxContainer">
//                         <label>Yes</label>
//                         <input type="radio" value="true" checked={bestSeller===true} onChange={handleBestSeller }/>
//                     </div>
//                     <div className="checkBoxContainer">
//                         <label>No</label>
//                         <input type="radio" value="false" checked={bestSeller===false} onChange={handleBestSeller }/>
//                     </div>
//                     </div>

//                 </div>
//                 <label>Description</label>
//                 <input type="text" value={description} onChange={(e)=>setDescription(e.target.value)} />
//                 <label>Firm Image</label>
//                 <input type="file"  onChange={ handleImageUpload} />
//             <br/>
//             <div className="btnSubmit">
//                     <button type='submit'>Submit</button>
//                 </div>
//           </form>
//           </div>
// )
// }

// export default AddProduct;


import React, { useState } from "react";
import { API_URL } from '../../data/apiPath';

const AddProduct = () => {
  const [productName, setProductName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState([]);
  const [bestseller, setBestseller] = useState(false); // ✅ lowercase to match backend
  const [image, setImage] = useState(null);
  const [description, setDescription] = useState("");

  const handleCategoryChange = (event) => {
    const value = event.target.value;
    if (category.includes(value)) {
      setCategory(category.filter((item) => item !== value));
    } else {
      setCategory([...category, value]);
    }
  };

  const handleBestseller = (event) => {
    const value = event.target.value === "true";
    setBestseller(value);
  };

  const handleImageUpload = (event) => {
    const selectedImage = event.target.files[0];
    setImage(selectedImage);
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    try {
      const loginToken = localStorage.getItem("loginToken");
      const firmId = localStorage.getItem("firmId");
      console.log("firmId inside AddProduct.jsx:", firmId);

      if (!loginToken || !firmId) {
        console.error("user not authenticated");
        return;
      }

      const formData = new FormData();
      formData.append("productName", productName);
      formData.append("price", price);
      formData.append("description", description);
      formData.append("bestseller", bestseller); // ✅ send to backend
      formData.append("image", image);

      category.forEach((value) => {
        formData.append("category", value);
      });

      const response = await fetch(`${API_URL}/product/add-product/${firmId}`, {
        method: "POST",
        headers: {
          token: loginToken, // if your backend checks vendor auth
        },
        body: formData,
      });

      const data = await response.json();

      if (response.ok) {
        alert("Product added successfully");
        // reset form
        setProductName("");
        setPrice("");
        setCategory([]);
        setBestseller(false);
        setImage(null);
        setDescription("");
      } else {
        alert(data.error || "Failed to add product");
      }
    } catch (error) {
      console.error("Error adding product:", error.message);
      alert("Failed to add product");
    }
  };

  return (
    <div className="firmSection">
      <form className="tableForm" onSubmit={handleAddProduct}>
        <h2>Add Product</h2>

        <label>Product Name</label>
        <input
          type="text"
          value={productName}
          onChange={(e) => setProductName(e.target.value)}
        />

        <label>Price</label>
        <input
          type="text"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <div className="checkInp">
          <label>Category</label>
          <div className="inputsContainer">
            <div className="checkBoxContainer">
              <label>Veg</label>
              <input
                type="checkbox"
                value="veg"
                checked={category.includes("veg")}
                onChange={handleCategoryChange}
              />
            </div>
            <div className="checkBoxContainer">
              <label>Non-Veg</label>
              <input
                type="checkbox"
                value="non-veg"
                checked={category.includes("non-veg")}
                onChange={handleCategoryChange}
              />
            </div>
          </div>
        </div>

        <div className="checkInp">
          <label>Best Seller</label>
          <div className="inputsContainer">
            <div className="checkBoxContainer">
              <label>Yes</label>
              <input
                type="radio"
                value="true"
                checked={bestseller === true}
                onChange={handleBestseller}
              />
            </div>
            <div className="checkBoxContainer">
              <label>No</label>
              <input
                type="radio"
                value="false"
                checked={bestseller === false}
                onChange={handleBestseller}
              />
            </div>
          </div>
        </div>

        <label>Description</label>
        <input
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <label>Product Image</label>
        <input type="file" onChange={handleImageUpload} />

        <br />
        <div className="btnSubmit">
          <button type="submit">Submit</button>
        </div>
      </form>
    </div>
  );
};

export default AddProduct;
