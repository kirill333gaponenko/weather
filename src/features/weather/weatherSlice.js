import {createSlice} from "@reduxjs/toolkit";


const weatherSlice = createSlice({
    name: 'weather',
    initialState: {
        country:null,
        city:null,
        temp:null,
        pressure:0,
        sunset:0,
    },
    reducers: {
        setWeather:(state, action)=>action.payload
    }
})

export default weatherSlice.reducer;
export const {setWeather} = weatherSlice.actions;