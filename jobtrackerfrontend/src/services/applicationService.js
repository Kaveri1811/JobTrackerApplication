import api from "./api";

export const getApplications = (page = 0, size = 10, sort = "appliedDate,desc") => {
    return api.get(`/applications?page=${page}&size=${size}&sort=${sort}`);
};

export const createApplication = (application) => {
    return api.post("/applications", application);
};

export const updateApplication = (id, application) => {
    return api.put(`/applications/${id}`, application);
};

export const deleteApplication = (id) => {
    return api.delete(`/applications/${id}`);
};

export const searchByCompany = (companyName) => {
    return api.get(`/applications/search/company?companyName=${companyName}`);
};

export const searchByPosition = (position) => {
    return api.get(`/applications/search/position?position=${position}`);
};

export const searchByLocation = (location) => {
    return api.get(`/applications/search/location?location=${location}`);
};

export const filterByStatus = (status) => {
    return api.get(`/applications/filter/status?status=${status}`);
};