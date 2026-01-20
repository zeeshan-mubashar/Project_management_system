import {
    Table, TableHead, TableRow, TableCell, TableBody, Chip
  } from '@mui/material';
  import type { Task } from '../types/project';
//   import { toggleTaskStatus } from '../api/projectApi';
  
  interface Props {
    tasks: Task[];
    onStatusToggle: (taskId: number) => void;
  }
  
  export default function TaskTable({ tasks, onStatusToggle }: Props) {
    // const handleToggle = async (taskId: number) => {
    //   await toggleTaskStatus(taskId);
    //   onStatusToggle(taskId); // Refresh parent
    // };
  
    return (
      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell>Task</TableCell>
            <TableCell>Due Date</TableCell>
            <TableCell>Status</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {tasks.map(task => (
            <TableRow key={task.id}>
              <TableCell>{task.name}</TableCell>
              <TableCell>{task.due_date}</TableCell>
              <TableCell>
                <Chip
                  label={task.status}
                  color={task.status === 'done' ? 'success' : 'warning'}
                  onClick={() => onStatusToggle(task.id)}
                  sx={{ cursor: 'pointer' }}
                />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    );
  }
  