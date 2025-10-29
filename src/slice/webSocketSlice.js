import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    status:"connecting",
    pumpMessage:"",
    disconnectEvents:[],
    error:null,
    // deviceStates will hold structured state parsed from incoming MQTT messages
    deviceStates: {},
}
const webSocketSlice = createSlice({
    name:"websocket",
    initialState,
    reducers:{
        setStatus:(state,action)=>{
            state.status = action.payload
        },
        setPumpMessage: (state,action)=>{
            state.pumpMessage = action.payload
        },
        setDeviceStates: (state, action) => {
            state.deviceStates = action.payload;
        },
        addDisconnectEvent: (state, action) => {
            state.disconnectEvents.unshift(action.payload);
        },
        setError: (state, action) => {
        state.error = action.payload;
        },
        resetWebSocket: () => initialState,
    
    }
});

export const {
    setStatus,
    setPumpMessage,
    setDeviceStates,
    addDisconnectEvent,
    setError,
    resetWebSocket
} = webSocketSlice.actions;

export default webSocketSlice.reducer;