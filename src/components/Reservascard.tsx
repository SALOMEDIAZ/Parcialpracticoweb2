import { useDispatch } from "react-redux"
import { Reservar } from "../store/slices/appSlice"
import { Espacios } from "../data/data";



export const ReservasCard = ({}) => {
const dispatch = useDispatch();

const handleReserva = () =>  {
    dispatch (Reservar ({id: Espacios.id, available: true}));
};

return (
    <div>
    <p>{Espacios.id}</p>
    <p>{Espacios.name}</p>
    <p>{Espacios.type}</p>
    <p>{Espacios.capacity}</p>
    <p>{Espacios.location}</p>
    <p>{Espacios.pricePerHour}</p>
    <p>{Espacios.available}</p>

    <button onClick= {handleReserva}>{Espacios.Updatestatus ? "Cancelar reserva": "Reservar"}</button>
    </div>
)

}