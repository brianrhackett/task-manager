import { useEffect, useState } from 'react';
import ConfirmModal from './ConfirmModal';
import api from './../services/api';

export default function TaskCard({ task, updateStatus, deleteTask }) {
	
	const priorityStyles = {
		high: 'bg-red-100 text-red-800',
		medium: 'bg-yellow-100 text-yellow-800',
		low: 'bg-green-100 text-green-800',
	};
	
	const [deleteModalOpen, setDeleteModalOpen] = useState(false);
	const [taskToDelete, setTaskToDelete] = useState(null);
	
	const handleDeleteConfirm = () => {
		deleteTask(task.id);

		setDeleteModalOpen(false);
		setTaskToDelete(null);
	};
	
	
	return (
		<div
			key={task.id}
			className="border rounded-lg p-4 shadow flex flex-col h-full"
		>
			<div className="gap-3">
				<div className="font-medium text-lg">
					{task.title}
				</div>

				<div className="text-sm text-gray-500 mt-2">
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

			<div className="flex my-3 justify-between items-center mt-auto pt-4">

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
					onClick={() => {
						setDeleteModalOpen(true);
					}}
					className="bg-red-500 text-white px-3 py-2 rounded"
				>
					Delete
				</button>

			</div>
			
			<ConfirmModal
				isOpen={deleteModalOpen}
				onClose={() => setDeleteModalOpen(false)}
				onConfirm={handleDeleteConfirm}
				task={task}
			/>
		</div>
	)
}
