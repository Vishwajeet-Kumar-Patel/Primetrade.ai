import React, { useEffect, useState } from 'react';
import ProtectedRoute from '@/components/ProtectedRoute';
import DashboardLayout from '@/components/DashboardLayout';
import { taskService, Task, TaskQueryParams } from '@/services/task.service';
import toast from 'react-hot-toast';
import TaskCard from '@/components/TaskCard';
import TaskModal from '@/components/TaskModal';
import TaskFilters from '@/components/TaskFilters';

export default function Dashboard() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [stats, setStats] = useState<any>(null);
  const [filters, setFilters] = useState<TaskQueryParams>({
    page: 1,
    limit: 20,
    sortBy: 'createdAt',
    order: 'desc',
  });

  useEffect(() => {
    fetchTasks();
    fetchStats();
  }, [filters]);

  const fetchTasks = async () => {
    try {
      setIsLoading(true);
      const response = await taskService.getTasks(filters);
      setTasks(response.data.tasks);
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to fetch tasks');
    } finally {
      setIsLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await taskService.getTaskStats();
      setStats(response.data);
    } catch (error) {
      console.error('Failed to fetch stats');
    }
  };

  const handleCreateTask = () => {
    setEditingTask(null);
    setIsModalOpen(true);
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const handleDeleteTask = async (taskId: string) => {
    if (!confirm('Are you sure you want to delete this task?')) return;

    try {
      await taskService.deleteTask(taskId);
      toast.success('Task deleted successfully');
      fetchTasks();
      fetchStats();
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to delete task');
    }
  };

  const handleTaskSaved = () => {
    setIsModalOpen(false);
    setEditingTask(null);
    fetchTasks();
    fetchStats();
  };

  const handleFilterChange = (newFilters: Partial<TaskQueryParams>) => {
    setFilters((prev) => ({ ...prev, ...newFilters, page: 1 }));
  };

  const statusCounts = {
    todo: stats?.byStatus?.find((s: any) => s._id === 'todo')?.count || 0,
    inProgress: stats?.byStatus?.find((s: any) => s._id === 'in-progress')?.count || 0,
    completed: stats?.byStatus?.find((s: any) => s._id === 'completed')?.count || 0,
  };

  return (
    <ProtectedRoute>
      <DashboardLayout>
        <div className="space-y-6">
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">My Tasks</h1>
              <p className="text-gray-600 mt-1">Manage your tasks efficiently</p>
            </div>
            <button onClick={handleCreateTask} className="btn-primary">
              + New Task
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="card bg-gradient-to-br from-blue-50 to-blue-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-blue-600">Total Tasks</p>
                  <p className="text-3xl font-bold text-blue-900">{stats?.total || 0}</p>
                </div>
                <div className="text-4xl">📊</div>
              </div>
            </div>
            <div className="card bg-gradient-to-br from-yellow-50 to-yellow-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-yellow-600">To Do</p>
                  <p className="text-3xl font-bold text-yellow-900">{statusCounts.todo}</p>
                </div>
                <div className="text-4xl">📝</div>
              </div>
            </div>
            <div className="card bg-gradient-to-br from-purple-50 to-purple-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-purple-600">In Progress</p>
                  <p className="text-3xl font-bold text-purple-900">{statusCounts.inProgress}</p>
                </div>
                <div className="text-4xl">⏳</div>
              </div>
            </div>
            <div className="card bg-gradient-to-br from-green-50 to-green-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-green-600">Completed</p>
                  <p className="text-3xl font-bold text-green-900">{statusCounts.completed}</p>
                </div>
                <div className="text-4xl">✅</div>
              </div>
            </div>
          </div>

          {/* Filters */}
          <TaskFilters filters={filters} onFilterChange={handleFilterChange} />

          {/* Tasks List */}
          {isLoading ? (
            <div className="flex justify-center items-center py-12">
              <div className="spinner"></div>
            </div>
          ) : tasks.length === 0 ? (
            <div className="card text-center py-12">
              <div className="text-6xl mb-4">📭</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No tasks found</h3>
              <p className="text-gray-600 mb-4">Create your first task to get started</p>
              <button onClick={handleCreateTask} className="btn-primary">
                + Create Task
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {tasks.map((task) => (
                <TaskCard
                  key={task._id}
                  task={task}
                  onEdit={handleEditTask}
                  onDelete={handleDeleteTask}
                />
              ))}
            </div>
          )}
        </div>

        {/* Task Modal */}
        <TaskModal
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setEditingTask(null);
          }}
          task={editingTask}
          onSave={handleTaskSaved}
        />
      </DashboardLayout>
    </ProtectedRoute>
  );
}
