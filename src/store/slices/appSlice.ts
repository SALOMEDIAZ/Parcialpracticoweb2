import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { Trabajadores } from '../../data/data';
import type {TrabajadoresType} from '../../type/ReservasType';


type AppState = {
	status: string;
	list: TrabajadoresType[];
	filter : type | available
};

const initialState: AppState = {
	status: 'ready',
	list: [],
	filter : "",
};

const appSlice = createSlice({
	name: 'app',
	initialState,
	reducers: {
		Reservar: (state, action: PayloadAction<string>) => {
			const Updatestatus  = state.list.find(i => i.id === action.payload.id)
			if (Updatestatus) Trabajadores.available = action.payload.available;
		},
		filtro: (state, action: PayloadAction<string>) => {
			state.filter = action.payload;
		},
		filtro: (state, action: PayloadAction<string>) => {
			state.filter = action.payload;
		},
	},
});

export const { setStatus } = appSlice.actions;
export default appSlice.reducer;
