function Display(props) {
    return (
      <div style={{ marginBottom: "20px" }}>
        <h2>Giá trị hiện tại:</h2>
        <h1>{props.count}</h1>
      </div>
    );
  }
  
  export default Display;
  