import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { Espacios } from '../../data/data';
import type {EspaciosType} from '../../type/ReservasType';


type AppState = {
	status: string;
	list: EspaciosType[];
	filter : type | available;
	available: meeting room| private office| shared desk| creative room;
}

const initialState: AppState = {
	status: 'ready',
	list: [],
	filter : "",
	available: {},
};

const appSlice = createSlice({
	name: 'app',
	initialState,
	reducers: {
		Reservar: (state, action: PayloadAction<string>) => {
			const Updatestatus  = state.list.find(i => i.id === action.payload.id)
			if (Updatestatus) Espacios.available = action.payload.available;
		},
		filtro: (state, action) => {
			state.filter = action.payload;
		},
	},
});

export const { Reservar,filtro } = appSlice.actions;
export default appSlice.reducer;
