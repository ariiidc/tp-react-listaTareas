import { useState } from "react";
import ListaTareas from "./ListaTareas";


const InputTareas = () => {
  const [tarea, setTarea] = useState('')
  const [tareas, setTareas] = useState([])
  const handleSubmit = (e) =>{
    e.preventDefault()
    setTareas([...tareas,tarea])
    setTarea('')

  }
  return (
    <section>
    <form className="mx-5 text-start" onSubmit={handleSubmit}>
      <label htmlFor="inputTareas" className="form-label">Agregar tarea</label>
      <div className="input-group mb-3">
        
        <input
          type="text"
          className="form-control"
          placeholder="Ej:nueva tarea"
          aria-label="Recipient’s username"
          id="inputTareas"
          aria-describedby="button-addon2"
          onChange={(e)=>{setTarea(e.target.value)}}
          value={tarea}
        ></input>
        <button
          className="btn btn-success"
          type="submit"
          id="button-addon2"
        >
          Button
        </button>
      </div>
    </form>
    <ListaTareas></ListaTareas>
    </section>
  );
};
export default InputTareas;
