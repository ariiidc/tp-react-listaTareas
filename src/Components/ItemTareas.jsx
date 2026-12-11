import { LuTrash2 } from "react-icons/lu";
const ItemTareas = ({tarea,borrarTareas}) => {
    
  return (
    <li className="list-group-item d-flex justify-content-between align-items-center">
      {tarea}
      <button onClick={()=>{borrarTareas(tarea)} }className="btn btn-danger"type="button"><LuTrash2 />
      </button>
    </li>
  );
};

export default ItemTareas;
