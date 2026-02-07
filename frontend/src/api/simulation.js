import api from './axios'

export const runSimulation = () => api.get('/simulation/run')
export const getSimulationById = (testCaseId) => api.get(`/simulation/${testCaseId}`)
