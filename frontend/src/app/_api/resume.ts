import {http} from "@/app/lib/requests";

export const getResume = () => {
  return http.get('/resume');
}

export const getResumeById = (id: number) => {
  return http.get(`/resume/${id}`);
}

export const listResumesByPage = (page: number, size: number) => {
  return http.get('/resume/list', { params: { page, size } });
}

export const saveResume = (resume: Record<string, any>) => {
  if (resume.id !== undefined && resume.id !== null) {
    return http.post(`/resume/${resume.id}`, resume);
  } else {
    return http.put(`/resume`, resume);
  }
}

export const deleteResume = (resumeId: number) => {
  return http.delete(`/resume/${resumeId}`);
}

export const exportPDF = (filename: string, html: string, format: string) => {
  return http.post('/export', { filename, html, format }, {
    responseType: 'blob'
  })
}
