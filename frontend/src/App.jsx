import { useEffect, useState } from 'react';
import api from './services/api';
import TaskForm from './components/TaskForm';
import DashboardCards from './components/DashboardCards';
import TaskCard from './components/TaskCard';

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

	const [filter, setFilter] = useState("all");

	const [filters, setFilters] = useState({
		status: "all",
		priority: "all",
		search: ""
	});
	const filteredTasks = tasks.filter((task) => {
		const matchesStatus =
			filters.status === "all" || task.status === filters.status;

		const matchesPriority =
			filters.priority === "all" || task.priority === filters.priority;

		return matchesStatus && matchesPriority;
	});
	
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
            
			
			<div className="flex gap4 my-4 bg-gray">
				<select
					value={filters.status}
					onChange={(e) =>
						setFilters({
							...filters,
							status: e.target.value,
						})
					}
					className="mx-3"
				>
					<option value="all">All Statuses</option>
					<option value="todo">To Do</option>
					<option value="in-progress">In Progress</option>
					<option value="done">Done</option>
				</select>
				
				<select
					value={filters.priority}
					onChange={(e) =>
						setFilters({
							...filters,
							priority: e.target.value,
						})
					}
					className="mx-3"
				>
					<option value="all">All Priorities</option>
					<option value="high">High</option>
					<option value="medium">Medium</option>
					<option value="low">Low</option>
				</select>
			</div>
			
			<div className="bg-white shadow rounded-lg p-6">
                <h2 className="text-xl font-semibold mb-4">
                    Tasks
                </h2>	
				
                <div className="
					grid 
					grid-cols-1 
					md:grid-cols-2 
					lg:grid-cols-3 
					gap-4
				">
					{filteredTasks.length === 0 && (
						<div className="text-center text-gray-500">
							No tasks match your filters.
						</div>
					)}
					{filteredTasks.map((task) => (
						<TaskCard key={task.id} task={task} updateStatus={updateStatus} deleteTask={deleteTask} />
					))}
				</div>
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