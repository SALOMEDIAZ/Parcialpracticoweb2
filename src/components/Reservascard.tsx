import { useDispatch } from "react-redux"
import { Reservar } from "../store/slices/appSlice"
import { Trabajadores } from "../data/data";



export const ReservasCard = ({id,name,type,capacity,location,pricePerHour,available}) => {
const dispatch = useDispatch();

const handleReserva = () =>  {
    dispatch (Reservar ({id: Trabajadores.id, available: true}));
};

return (
    <div>
    <h1>Sistema de Reservas de Espacios de Trabajo</h1>
    <p>{Trabajadores.id}</p>
    <p>{Trabajadores.name}</p>
    <p>{Trabajadores.type}</p>
    <p>{Trabajadores.capacity}</p>
    <p>{Trabajadores.location}</p>
    <p>{Trabajadores.pricePerHour}</p>
    <p>{Trabajadores.available}</p>

    <button onClick= {handleReserva}>{Trabajadores.Updatestatus ? "Cancelar reserva": "Reservar"}</button>
    </div>
)

}