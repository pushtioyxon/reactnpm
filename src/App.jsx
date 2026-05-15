import "./App.css";
import { useState } from "react";

function App() {
  const [name, setName] = useState("Sevara");
  const [events, setEvents] = useState([
    { title: "akhror's birtday party", id: 1 },
    { title: "akhror's leave stream", id: 2 },
    { title: "match:manchester united vs barcelona", id: 3 },
  ]);
  const handleClick = () => {
    setName("Ruxshona");
  };

  // delete item
  const handleDelete = (id) => {
    //1
    // const filteredEvents =events.filter((event)=>{
    //   return event.id !== id
    // })
    //2
    // setEvents(events.filter((event)=>{
    //    return event.id !== id
    // }))
//3
    setEvents((prev)=>{
      return prev.filter((event)=>{
        return event.id !==id
      })
    })
  };
  return (
    <div className="App">
      <h1> My name is {name}</h1>
      <button onClick={handleClick}>Change name</button>
      {events.map((event) => {
        return (
          <div key={event.id}>
            <h2>{event.title}</h2>
            <button
              onClick={() => {
                handleDelete(event.id);
              }}
            >
              delete
            </button>
          </div>
        );
      })}
    </div>
  );
}

export default App;
