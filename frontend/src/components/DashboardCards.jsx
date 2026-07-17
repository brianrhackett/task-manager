export default function DashboardCards({ tasks }) {
    const totalTasks = tasks.length;

    const completedTasks = tasks.filter(
        task => task.status === 'done'
    ).length;

    const inProgressTasks = tasks.filter(
        task => task.status === 'in_progress'
    ).length;

    const completionRate = totalTasks > 0
        ? Math.round((completedTasks / totalTasks) * 100)
        : 0;

    const cards = [
        {
            title: 'Total Tasks',
            value: totalTasks,
        },
        {
            title: 'Completed',
            value: completedTasks,
        },
        {
            title: 'In Progress',
            value: inProgressTasks,
        },
        {
            title: 'Completion Rate',
            value: `${completionRate}%`,
        },
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            {cards.map((card) => (
                <div
                    key={card.title}
                    className="bg-white rounded-lg shadow p-5"
                >
                    <div className="text-sm text-gray-500">
                        {card.title}
                    </div>

                    <div className="text-3xl font-bold mt-2">
                        {card.value}
                    </div>
                </div>
            ))}
        </div>
    );
}
