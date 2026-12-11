import ItemTareas from "./ItemTareas";
const ListaTareas = ({tareas}) => {
    return (
        <ul className="list-group mx-5">
           {tareas.map((tarea) => <ItemTareas key={tarea} tarea={tarea} />)}
        </ul>
    );
};

export default ListaTareas;