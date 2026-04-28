export type TrabajadoresType ={
    id: number,
    name: "string",
    type: "string",
    capacity: number,
    location: "string",
    pricePerHour: number,
    available: boolean,
}
export type Rootstate= ReturnType<typeof store.getState>;
