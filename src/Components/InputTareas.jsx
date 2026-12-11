import { useState } from "react";
import ListaTareas from "./ListaTareas";

const InputTareas = () => {
  const [tarea, setTarea] = useState("");
  const [tareas, setTareas] = useState([]);
  const borrarTareas = (nombreTarea) => {
  const tareasFiltradas = tareas.filter((item) => item !== nombreTarea)
  setTareas(tareasFiltradas)
}
  const esRepetida= tareas.some(
  (guardada)=>guardada.trim().toLocaleLowerCase()===tarea.trim().toLocaleLowerCase()
  )
  const regExp = /^[a-zA-Z0-9ÑñäëïöüáéíóúÁÉÍÓÚÄËÏÖÜ ]+$/;
  const handleSubmit = (e) => {
    e.preventDefault();
    if (tarea.trim().length < 3 || tarea.trim().length > 25) {
      alert("ingresa un texto entre 3 y 25 caracteres");
      return
    }
  
    if (!regExp.test(tarea.trim())) {
      alert("No puedes agregar caracteres especiales")
      return false;
    }
    if (esRepetida){
      alert("No se puede ingresar tareas con el mismo nombre")
      return

    }
    setTareas([...tareas, tarea]);
    setTarea("");
  };
  return (
    <section>
      <form className="mx-5 text-start" onSubmit={handleSubmit}>
        <label htmlFor="inputTareas" className="form-label">
          Agregar tarea
        </label>
        <div className="input-group mb-3">
          <input
            type="text"
            className="form-control"
            placeholder="Ej:nueva tarea"
            aria-label="Recipient’s username"
            id="inputTareas"
            aria-describedby="button-addon2"
            onChange={(e) => {
              setTarea(e.target.value);
            }}
            value={tarea}
          ></input>
          <button className="btn btn-success" type="submit" id="button-addon2">
            Button
          </button>
        </div>
      </form>
      <ListaTareas tareas={tareas} borrarTareas={borrarTareas}></ListaTareas>
    </section>
  );
};

export default InputTareas;
