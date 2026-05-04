import "./App.css";

function App() {
  let name = "Sevara";

  const handleClick = () => {
    name = "Seva";
    console.log(name);
    
  };
  return (
    <div className="App">
      <h1> My name is {name}</h1>
      <button onClick={handleClick}>Change name</button>
    </div>
  );
}

export default App;
