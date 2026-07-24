import { useState } from "react";

function CreateProduct() {
  const [product, setProduct] = useState({
    productname: "",
    price: "",
    description: "",
    isAvailable: false,
  });

  const { productname, price, description, isAvailable } = product;

  const handleInputData = (e) => {
    const { name, value, type, checked } = e.target;

    setProduct((prev) => ({
      ...prev,
      [name]:
        type === "checkbox"
          ? checked
          : type === "number"
            ? Number(value)
            : value,
    }));
  };

  const handleFormData = async (e) => {
    e.preventDefault();

    try {
      console.log(product);

      const response = await fetch("http://localhost:8000/api/v1/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(product),
      });

      const data = await response.json();
      console.log(data);

      setProduct({
        productname: "",
        price: "",
        description: "",
        isAvailable: false,
      });
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      <h1>Product Form</h1>

      <form onSubmit={handleFormData}>
        <div>
          <label htmlFor="productname">Product Name</label>
          <br />
          <input
            type="text"
            id="productname"
            name="productname"
            value={productname}
            onChange={handleInputData}
          />
        </div>

        <br />

        <div>
          <label htmlFor="price">Price</label>
          <br />
          <input
            type="number"
            id="price"
            name="price"
            value={price}
            onChange={handleInputData}
          />
        </div>

        <br />

        <div>
          <label htmlFor="description">Description</label>
          <br />
          <input
            type="text"
            id="description"
            name="description"
            value={description}
            onChange={handleInputData}
          />
        </div>

        <br />

        <div>
          <input
            type="checkbox"
            id="isAvailable"
            name="isAvailable"
            checked={isAvailable}
            onChange={handleInputData}
          />
          <label htmlFor="isAvailable"> Is Available</label>
        </div>

        <br />

        <button type="submit">Create Product</button>
      </form>
    </div>
  );
}

export default CreateProduct;
