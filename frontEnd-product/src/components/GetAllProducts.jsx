function GetAllProducts({ product, getId }) {
  const { _id, productname, price, description } = product;

  const buttonStyle = {
    background: "blue",
    borderWidth: "medium",
    borderStyle: "none",
    borderColor: "currentcolor",
    borderImage: "none",
    width: "70px",
    height: "37px",
    borderRadius: "11px",
    color: "white",
    fontSize: "20px",
    margin: "0px 3px",
  };
  return (
    <>
      <div>
        <p>productname :{productname}</p>
        <p>Price :{price}</p>
        <p>description:{description}</p>
        <div>
          <button style={buttonStyle} onClick={() => getId(_id)}>
            view
          </button>
          <button style={buttonStyle} onClick={() => getId(_id)}>
            Edit
          </button>
          <button style={buttonStyle} onClick={() => getId(_id)}>
            Delete
          </button>
        </div>
      </div>
    </>
  );
}

export default GetAllProducts;
