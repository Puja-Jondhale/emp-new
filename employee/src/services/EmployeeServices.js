import axios from "axios";

const BASE_URL = "http://10.167.7.154:8080/employee";

export const register = (employee) => {
  return axios.post(`${BASE_URL}/registration`, employee);
};

export const login = (credentials) => {
  return axios.post(`${BASE_URL}/login`, credentials);
};

export const insertEmployee = (employee) => {
  return axios.post(`${BASE_URL}/insertEmployee`, employee);
};

export const updateEmployee = (employee) => {
  return axios.put(`${BASE_URL}/updateEmployee`, employee);
};

export const deleteEmployee = (empId) => {
  return axios.delete(`${BASE_URL}/deleteEmployee/${empId}`);
};

export const getEmployee = (empId) => {
  return axios.get(`${BASE_URL}/getEmployeeById/${empId}`);
};

export const listEmployees = () => {
  return axios.get(`${BASE_URL}/getAllEmployee`);
};