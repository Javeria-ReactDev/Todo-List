import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { BsCircleFill, BsFill0CircleFill, BsFillCheckCircleFill, BsFillTrashFill } from "react-icons/bs";

function Home() {
  const [task, settask] = useState("");
  const [todos, settodos] = useState([]);


  useEffect(() => {
    axios.get("http://localhost:5000/get")
      .then(res => settodos(res.data))
      .catch(err => console.log(err));
  }, []);

  const handleEdit = (id) =>{
axios.put(`http://localhost:5000/update/${id}`)
      .then(result => {
        location.reload()
      })
      .catch(err => console.log(err));
  }
const handleDelete =(id)=>{
  axios.delete(`http://localhost:5000/delete/${id}`)
      .then(result =>{
        location.reload()
      })
      .catch(err => console.log(err));
}
  const handleAdd = () => {
    if (!task) {
      alert("Please enter a task");
      return;
    }

    axios.post("http://localhost:5000/add", { task })
      .then(res => {
        alert("Task added successfully!");
        settodos([...todos, { task }]);
        settask("");
      })
      .catch(err => {
        console.log(err);
      });
  };

  return (
    <div className="home">
      <h2>Add your Task</h2>
      <div className="create_form">
        <input
          type="text"
          placeholder="Enter Task"
          value={task}
          onChange={(e) => settask(e.target.value)}/>
        <button onClick={handleAdd}>Add</button>
      </div>

      <h2>All Tasks</h2>
      {todos.length === 0 ? (
        <div><h3>No Record</h3></div>
      ) : (
        todos.map((todo, index) => (
        
          <div  className='task' key={index}>
          <div className='checkbox' onClick={ () => handleEdit(todo._id)}>

            {todo.done ? <BsFillCheckCircleFill className="icon"></BsFillCheckCircleFill>
            : <BsCircleFill className="icon"/>
            }

            <p className={todo.done ?  "line-through" : ""}> {todo.task} </p>
          </div>
          <div>
            <span><BsFillTrashFill className="icon" onClick={() => handleDelete(todo._id)}/></span>
          </div>
          </div>
        ))
      )}
    </div>
  );
}

export default Home;
