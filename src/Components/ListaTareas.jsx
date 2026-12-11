import ItemTareas from "./ItemTareas";
const ListaTareas = ({tareas, borrarTareas}) => {
    return (
        <ul className="list-group mx-5" >
           {tareas.map((tarea) => <ItemTareas borrarTareas={borrarTareas} key={tarea} tarea={tarea} />)}
        </ul>
    );
};

export default ListaTareas;