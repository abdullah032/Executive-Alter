import React from 'react';
import { Plus } from 'lucide-react';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { Dashboard } from './pages/Dashboard';
import { TaskDetails } from './pages/TaskDetails';
import { KanbanBoard } from './pages/KanbanBoard';
import { Reports } from './pages/Reports';
import { Projects } from './pages/Projects';
import { NewProject } from './pages/NewProject';
import { Settings } from './pages/Settings';
import { Login } from './pages/Login';
import { Signup } from './pages/Signup';
import { CreateTaskModal } from './components/CreateTaskModal';
import { motion, AnimatePresence } from 'motion/react';
import { BrowserRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';

// Create a simple event bus for the modal
export const openCreateTaskModal = () => {
  window.dispatchEvent(new CustomEvent('open-create-task-modal'));
};

const AppContent = () => {
  const location = useLocation();
  const [isModalOpen, setIsModalOpen] = React.useState(false);

  React.useEffect(() => {
    const handleOpen = () => setIsModalOpen(true);
    window.addEventListener('open-create-task-modal', handleOpen);
    return () => window.removeEventListener('open-create-task-modal', handleOpen);
  }, []);

  const isAuthPage = location.pathname === '/login' || location.pathname === '/signup';
  const isDetailsPage = location.pathname.startsWith('/tasks/');
  const isNewProjectPage = location.pathname === '/projects/new';

  if (isAuthPage) {
    return (
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    );
  }

  return (
    <div className="min-h-screen bg-surface">
      <Sidebar />
      
      <main className="ml-64 min-h-screen pb-20">
        <TopBar />
        
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/kanban" element={<KanbanBoard />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/new" element={<NewProject />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/tasks/:id" element={<TaskDetails />} />
          <Route path="/login" element={<Navigate to="/" replace />} />
          <Route path="/signup" element={<Navigate to="/" replace />} />
          {/* Fallback for other routes */}
          <Route path="*" element={<Dashboard />} />
        </Routes>
      </main>

      <AnimatePresence>
        {isModalOpen && <CreateTaskModal onClose={() => setIsModalOpen(false)} />}
      </AnimatePresence>

      {/* Floating Action Button - Suppressed on Details and New Project per strategy */}
      {!isDetailsPage && !isNewProjectPage && (
        <motion.button 
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={openCreateTaskModal}
          className="fixed bottom-8 right-8 w-14 h-14 bg-primary text-on-primary rounded-full shadow-2xl flex items-center justify-center z-50 hover:bg-primary-container transition-colors"
        >
          <Plus className="w-6 h-6" />
        </motion.button>
      )}
    </div>
  );
};

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
