import ListaTareas from "./ListaTareas";

const InputTareas = () => {
  return (
    <section>
    <form className="mx-5 text-start">
      <label htmlFor="inputTareas " className="form-label">Agregar tarea</label>
      <div className="input-group mb-3">
        
        <input
          type="text"
          className="form-control"
          placeholder="Ej:nueva tarea"
          aria-label="Recipient’s username"
          id="inputTareas"
          aria-describedby="button-addon2"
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
