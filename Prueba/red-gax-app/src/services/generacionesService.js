import api from "./api";
const endPoint='/generaciones'

export const getAll=async ()=>{
    const response = await api.get(endPoint);
    return response.data;
};

export const create=async(data)=>{
    const response=await api.post(endPoint,data)
    return response.data;
};

export const borrrar=async(id)=>{
    const response=await api.delete(`${endPoint}/${id}`);
    return response.data;
};

export const modificar=async(id, data)=>{
    const response=await api.put(`${endPoint}/${id}`,data);
    return response.data;
};