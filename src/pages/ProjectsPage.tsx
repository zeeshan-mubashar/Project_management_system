import { useEffect, useState } from 'react';
import { Container, Typography, Button } from '@mui/material';
import ProjectForm from '../components/ProjectForm';
import ProjectList from '../components/ProjectList';
import { getProjects, createProject } from '../api/projectApi';
import type { Project } from '../types/project';

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [showForm, setShowForm] = useState(false);

  const loadProjects = async () => {
    const res = await getProjects();
    setProjects(res.data);
  };

  const handleCreate = async (name: string, description: string) => {
    await createProject({ name, description });
    setShowForm(false);
    loadProjects();
  };

  useEffect(() => {
    loadProjects();
  }, []);

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Project Management System
      </Typography>

      <Button
        variant="contained"
        onClick={() => setShowForm(!showForm)}
      >
        Create Project
      </Button>

      {showForm && <ProjectForm onCreate={handleCreate} />}

      <ProjectList projects={projects} onProjectUpdate={loadProjects} />
    </Container>
  );
}
