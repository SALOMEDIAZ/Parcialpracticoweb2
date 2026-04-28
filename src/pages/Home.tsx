import { useDispatch,useSelector } from "react-redux";
import { filtro } from "../store/slices/appSlice";
import type  { Rootstate } from "../type/ReservasType";
import { Espacios } from "../data/data";
import { ReservasCard } from "../components/Reservascard";


export const Home = ()=> {
const {list,status,filter}=useSelector((state:Rootstate)=> state.Espacios);
const dispatch= useDispatch();


const filterList = addListener.filter(()=>{
    if (filtro === "Todos") return true;
    if (filtro === "Tipo") return Espacios.type;
    if (filtro === "Disponibilidad") return Espacios.available=== true;
})

return (
    <div>
        <h1>Sistema de Reservas de Espacios de Trabajo</h1>
        <button onClick={()=>dispatch(filtro("Todos"))}>Todos</button>
        <button onClick={()=>dispatch(filtro("Tipo"))}>Tipo</button>
        <button onClick={()=>dispatch(filtro("Disponibilidad"))}>Disponibilidad</button>

        {filterList.map((Espacios)=>(<ReservasCard key= {Espacios.id}Espacios={Espacios}></ReservasCard>))}
    </div>
)
}