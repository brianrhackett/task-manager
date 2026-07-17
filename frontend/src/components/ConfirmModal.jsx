export default function ConfirmModal({ isOpen, onClose, onConfirm, task }) {
	if (!isOpen) return null;

	return (
		<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" onClick={onClose}>
			<div className="w-full max-w-md rounded-lg bg-white p-6 shadow-lg" onClick={(e) => e.stopPropagation()}>
				<h2 className="text-xl font-semibold">
					Delete Task?
				</h2>

				<p className="mt-3 text-gray-600">
					Are you sure you want to delete{" "}
					<span className="font-medium">{task?.title}</span>?
					This action cannot be undone.
				</p>

				<div className="mt-6 flex justify-end gap-3">
					<button
						onClick={onClose}
						className="rounded-md border px-4 py-2"
					>
						Cancel
					</button>

					<button
						onClick={onConfirm}
						className="rounded-md bg-red-600 px-4 py-2 text-white"
					>
						Delete
					</button>
				</div>
			</div>
		</div>
	);
}
