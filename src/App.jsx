import "./App.css";
import { useState } from "react";


function App(){
  const [inputValue , setInputValue] =useState("");
  const [todos,setTodos] =useState([]);
  const handleInputChange = (event) =>{
    setInputValue(event.target.value);
  };
  const addTodo =() => {
    setTodos([...todos,inputValue]);
    setInputValue("");
  };
  const deleteTodo =(index) =>{
    const newTodos =todos.filter((t,i)=> i !==index);
    setTodos(newTodos);
  };
  return(

    <div className="App">
      <h1> TO DO APP</h1>
      <input type="text" onChange={handleInputChange } 
      value={inputValue}
      />
      
      <button onClick={addTodo}> ADD</button>
      <ul>
        {todos.map((t,index)=> (
          <li key ={index}>
            {t}
                    <button onClick={()=> deleteTodo(index)}>Delete</button>


          </li>
        ) )} 
      </ul>
     

    </div>
  );
}
export default App;