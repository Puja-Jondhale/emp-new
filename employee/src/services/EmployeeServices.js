import axios from "axios";

const REST_API_BASE_URL = 'http://localhost:8080/employee/registration';

export const register =(employee)=>axios.post(REST_API_BASE_URL,employee);

export const login=(employee)=>axios.post(REST_API_BASE_URL,employee);

export const listEmployees =()=>axios.get(REST_API_BASE_URL);

export const insetEmployee =(employee) =>axios.post(REST_API_BASE_URL,employee);

export const getEmployee =(employee) =>axios.get(REST_API_BASE_URL +'/'+empId);

export const updateEmployee =(employee)=>axios.put(REST_API_BASE_URL+'/'+empId,employee);

export const deleteEmployee =(employee)=>axios.delete(REST_API_BASE_URL+'/'+empId,employee);