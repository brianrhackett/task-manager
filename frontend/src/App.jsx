import { useEffect, useState } from 'react';
import api from './services/api';
import TaskForm from './components/TaskForm';
import DashboardCards from './components/DashboardCards';

export default function App() {
    const [tasks, setTasks] = useState([]);

	const [showModal, setShowModal] = useState(false);

    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {
        try {
            const response = await api.get('/tasks');
            setTasks(response.data);
        } catch (error) {
            console.error(error);
        }
    };

	const addTask = (task) => {
		setTasks([task, ...tasks]);
	};
	
	const updateStatus = async (id, status) => {
		try {
			const task = tasks.find(t => t.id === id);

			const response = await api.put(`/tasks/${id}`, {
				...task,
				status,
			});

			setTasks(
				tasks.map(t =>
					t.id === id ? response.data : t
				)
			);

		} catch (error) {
			console.error(error);
		}
	};
	
	const deleteTask = async (id) => {
		try {
			await api.delete(`/tasks/${id}`);

			setTasks(
				tasks.filter(task => task.id !== id)
			);

		} catch (error) {
			console.error(error);
		}
	};
	
	const priorityStyles = {
		high: 'bg-red-100 text-red-800',
		medium: 'bg-yellow-100 text-yellow-800',
		low: 'bg-green-100 text-green-800',
	};

    return (
        <div className="max-w-5xl mx-auto p-8">
            <h1 className="text-3xl font-bold mb-6">
                Task Tracker
            </h1>

			<DashboardCards tasks={tasks} />

			<button
				onClick={() => setShowModal(true)}
				className="bg-blue-600 text-white px-4 py-2 rounded mb-6"
			>
				+ Add Task
			</button>
            
			<div className="bg-white shadow rounded-lg p-6">
                <h2 className="text-xl font-semibold mb-4">
                    Tasks
                </h2>	
				
                <ul className="space-y-3">
					{tasks.map((task) => (
						<li
							key={task.id}
							className="border rounded-lg p-4 flex justify-between items-center"
						>
							<div>
								<div className="font-medium text-lg">
									{task.title}
								</div>

								<div className="text-sm text-gray-500">
									{task.description}
								</div>

								<div className="mt-2 text-sm">
									Priority: 
									<span 
										className={`px-2 py-1 rounded-full text-sm font-bold mx-2 ${priorityStyles[task.priority]}`}>
										{task.priority}
									</span>
								</div>
							</div>

							<div className="flex items-center gap-3">

								<select
									value={task.status}
									onChange={(e) =>
										updateStatus(task.id, e.target.value)
									}
									className="border rounded p-2"
								>
									<option value="todo">
										Todo
									</option>

									<option value="in_progress">
										In Progress
									</option>

									<option value="done">
										Done
									</option>
								</select>


								<button
									onClick={() => deleteTask(task.id)}
									className="bg-red-500 text-white px-3 py-2 rounded"
								>
									Delete
								</button>

							</div>
						</li>
					))}
				</ul>
            </div>
			{showModal && (
				<div className="fixed inset-0 bg-black/50 flex items-center justify-center">

					<div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">

						<div className="flex justify-between items-center mb-4">

							<h2 className="text-xl font-bold">
								Add Task
							</h2>

							<button
								onClick={() => setShowModal(false)}
								className="text-gray-500 hover:text-gray-800"
							>
								✕
							</button>

						</div>


						<TaskForm 
							onTaskAdded={(task) => {
								addTask(task);
								setShowModal(false);
							}}
						/>

					</div>

				</div>
			)}
        </div>
    );
}