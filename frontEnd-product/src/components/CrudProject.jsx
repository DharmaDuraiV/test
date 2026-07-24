import { useEffect, useState } from "react";
import CreateProduct from "./CreateProduct";
import GetAllProducts from "./GetAllProducts";

function CrudProject() {
  const [dbProducts, setDbProducts] = useState([]);

  const getAllData = async () => {
    try {
      const response = await fetch("http://localhost:8000/api/v1/products");
      const { data } = await response.json();
      // console.log(data);
      setDbProducts(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getAllData();
  }, []);

  const handleClick = (id) => {
    console.log(id);
  };

  return (
    <>
      <CreateProduct />

      {dbProducts.length !== 0 ? (
        dbProducts.map((product) => {
          return (
            <div
              key={product._id}
              style={{
                background: "lightblue",
                width: "250px",
                height: "300px",
                display: "inline-flex",
                justifyContent: "center",
                margin: "10px",
              }}
            >
              <GetAllProducts getId={handleClick} product={product} />
            </div>
          );
        })
      ) : (
        <h1>Products not found</h1>
      )}
    </>
  );
}

export default CrudProject;
