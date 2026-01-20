import { useState } from 'react';
import { Button, TextField, Stack, Paper } from '@mui/material';

interface Props {
  onCreate: (name: string, description: string) => void;
}

export default function ProjectForm({ onCreate }: Props) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  const submit = () => {
    if (!name.trim()) return alert('Project name is required');
    onCreate(name, description);
    setName('');
    setDescription('');
  };

  return (
    <Paper sx={{ p: 3 }}>
      <Stack spacing={2}>
        <TextField
          label="Project Name"
          value={name}
          onChange={e => setName(e.target.value)}
          required
        />
        <TextField
          label="Description"
          value={description}
          onChange={e => setDescription(e.target.value)}
        />
        <Button variant="contained" onClick={submit}>
          Create Project
        </Button>
      </Stack>
    </Paper>
  );
}
