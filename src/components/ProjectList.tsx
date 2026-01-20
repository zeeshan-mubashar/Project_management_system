// import {
//     Card, CardContent, Typography, Button, Stack
//   } from '@mui/material';
//   import TaskTable from './TaskTable';
//   import type { Project } from '../types/project';
  
//   interface Props {
//     projects: Project[];
//   }
  
//   export default function ProjectList({ projects }: Props) {
//     return (
//       <Stack spacing={2}>
//         {projects.map(project => (
//           <Card key={project.id}>
//             <CardContent>
//               <Typography variant="h6">{project.name}</Typography>
//               <Typography color="text.secondary">
//                 {project.description}
//               </Typography>
  
//               <TaskTable tasks={project.tasks} />
  
//               <Button sx={{ mt: 2 }} variant="outlined">
//                 Add Task
//               </Button>
//             </CardContent>
//           </Card>
//         ))}
//       </Stack>
//     );
//   }
  
import { useState } from 'react';
import {
  Card,
  CardContent,
  Typography,
  Button,
  Stack
} from '@mui/material';
import TaskTable from './TaskTable';
import TaskForm from './TaskForm';
import type { Project } from '../types/project';
import { addTask, toggleTaskStatus } from '../api/projectApi';

interface Props {
  projects: Project[];
  onProjectUpdate: () => void; // Refresh projects
}

export default function ProjectList({ projects, onProjectUpdate }: Props) {
  const [openProjectId, setOpenProjectId] = useState<number | null>(null);

  const handleAddTask = async (name: string, due_date: string) => {
    if (openProjectId === null) return;

    await addTask(openProjectId, { name, due_date });
    setOpenProjectId(null);
    onProjectUpdate(); // Refresh project list
  };
  const handleToggle = async (taskId: number) => {
    try {
      await toggleTaskStatus(taskId);
      onProjectUpdate(); // Refresh project list after toggling
    } catch (error) {
      console.error('Failed to toggle task status:', error);
    }
  };

  return (
    <Stack spacing={2}>
      {projects.map(project => (
        <Card key={project.id}>
          <CardContent>
            <Typography variant="h6">{project.name}</Typography>
            <Typography color="text.secondary">
              {project.description}
            </Typography>

            <TaskTable tasks={project.tasks} onStatusToggle={handleToggle} />

            <Button
              sx={{ mt: 2 }}
              variant="outlined"
              onClick={() => setOpenProjectId(project.id)}
            >
              Add Task
            </Button>

            {/* Task Modal */}
            {openProjectId === project.id && (
              <TaskForm
                open={true}
                onClose={() => setOpenProjectId(null)}
                onSubmit={handleAddTask}
              />
            )}
          </CardContent>
        </Card>
      ))}
    </Stack>
  );
}
