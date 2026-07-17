import { useState } from 'react';
import api from '../services/api';

export default function TaskForm({ onTaskAdded }) {
    const [form, setForm] = useState({
        title: '',
        description: '',
        priority: 'medium',
    });

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await api.post('/tasks', {
                ...form,
                status: 'todo',
            });

            onTaskAdded(response.data);

            setForm({
                title: '',
                description: '',
                priority: 'medium',
            });

        } catch (error) {
            console.error(error);
        }
    };

    return (
        <form 
            onSubmit={handleSubmit}
        >

            <input
                type="text"
                name="title"
                placeholder="Task title"
                value={form.title}
                onChange={handleChange}
                className="border rounded p-2 w-full mb-3"
            />

            <textarea
                name="description"
                placeholder="Description"
                value={form.description}
                onChange={handleChange}
                className="border rounded p-2 w-full mb-3"
            />

            <select
                name="priority"
                value={form.priority}
                onChange={handleChange}
                className="border rounded p-2 w-full mb-3"
            >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
            </select>

            <button
                type="submit"
                className="bg-blue-600 text-white px-4 py-2 rounded"
            >
                Add Task
            </button>
        </form>
    );
}
