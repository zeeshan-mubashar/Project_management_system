import axios from 'axios';
import type { Project, Task } from '../types/project';

const API_URL = 'http://127.0.0.1:8080/api'; // Update if your Docker container exposes differently

// ---------------------- Projects ----------------------

// Get all projects
export const getProjects = () => {
  return axios.get<Project[]>(`${API_URL}/projects`);
};

// Create a new project
export const createProject = (data: {
  name: string;
  description: string;
}) => {
  return axios.post<Project>(`${API_URL}/projects`, data);
};

// ---------------------- Tasks ----------------------

// Add a task to a project
export const addTask = (
  projectId: number,
  data: { name: string; due_date: string }
) => {
  return axios.post<Task>(`${API_URL}/projects/${projectId}/tasks`, data);
};

// Toggle task status
export const toggleTaskStatus = (taskId: number) => {
  return axios.patch<Task>(`${API_URL}/tasks/${taskId}/status`);
};
