import { useEffect, useState } from "react";
import { Plus, Trash2, CheckCircle2, Circle, LayoutDashboard, FileUp, Loader2, LogOut } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { addTask, deleteTask, toggleTaskStatus } from "@/store/tasksSlice";
import { logout } from "@/store/authSlice";

interface Task {
  id: string;
  title: string;
  description: string;
  status: string;
  username?: string;
}

export default function DashboardPage() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const currentUser = useAppSelector((s) => s.auth.currentUser);
  const allTasks = useAppSelector((s) => s.tasks.tasks);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState("");
  const [userRole, setUserRole] = useState<"USER" | "ADMIN">("USER");

  const fetchTasks = async () => {
    try {
      const role = currentUser?.role ?? "USER";
      const user = currentUser?.username ?? "";
      setUserRole(role);

      const mapped: Task[] = allTasks.map((t) => ({
        id: t.id,
        title: t.title,
        description: t.description,
        status: t.status,
        username: t.ownerUsername,
      }));

      if (role === "ADMIN") setTasks(mapped);
      else setTasks(mapped.filter((t) => t.username === user));
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [allTasks, currentUser]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    setLoading(true);
    try {
      const owner = currentUser?.username ?? "";
      if (!owner) {
        setError("Please sign in again");
        return;
      }
      dispatch(addTask({ title: title.trim(), description: description.trim(), ownerUsername: owner }));
      setTitle("");
      setDescription("");
      setError("");
    } finally {
      setLoading(false);
    }
  };

  const handleToggleStatus = async (task: Task) => {
    if (!task.id) return;
    dispatch(toggleTaskStatus({ id: task.id }));
  };

  const handleDelete = async (id: string) => {
    if (!id) return;
    dispatch(deleteTask({ id }));
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <div className="space-y-10 py-6 px-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <motion.div
           initial={{ opacity: 0, x: -20 }}
           animate={{ opacity: 1, x: 0 }}
        >
          <h1 className="text-4xl font-extrabold tracking-tight flex items-center gap-3">
            <LayoutDashboard className="h-10 w-10 text-primary" />
            Workspace
          </h1>
          <p className="text-muted-foreground mt-2 text-lg">
            Manage your project tasks and cloud assets.
          </p>
        </motion.div>
        
        <motion.div
           initial={{ opacity: 0, x: 20 }}
           animate={{ opacity: 1, x: 0 }}
           className="flex items-center gap-3"
        >
          <Link
            to="/dashboard/upload"
            className="inline-flex items-center gap-2 bg-secondary text-secondary-foreground px-6 py-2.5 rounded-xl font-medium hover:bg-secondary/80 transition-all border border-border"
          >
            <FileUp className="h-5 w-5" />
            File Center
          </Link>
          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-2 bg-destructive/10 text-destructive px-6 py-2.5 rounded-xl font-medium hover:bg-destructive hover:text-white transition-all border border-destructive/20"
          >
            <LogOut className="h-5 w-5" />
            Logout
          </button>
        </motion.div>
      </div>

      <div className="grid gap-10 lg:grid-cols-12">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="lg:col-span-4"
        >
          <div className="glassmorphism p-8 rounded-3xl sticky top-6">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <Plus className="h-6 w-6 text-primary" />
              New Task
            </h2>
            <form className="space-y-5" onSubmit={handleCreate}>
              {error && (
                <div className="text-sm text-destructive bg-destructive/10 p-3 rounded-lg border border-destructive/20">{error}</div>
              )}
              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground ml-1">Title</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Task title..."
                  className="w-full rounded-xl border border-border bg-background/50 p-3 focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground ml-1">
                  Description
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Details..."
                  className="w-full rounded-xl border border-border bg-background/50 p-3 focus:outline-none focus:ring-2 focus:ring-primary min-h-[120px] transition-all"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-primary text-primary-foreground py-3.5 rounded-xl font-bold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : "Create Task"}
              </button>
            </form>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-8 space-y-4"
        >
          <div className="glassmorphism rounded-3xl overflow-hidden border border-border/50">
            <div className="p-6 border-b border-border/50 bg-muted/20 font-bold text-xl flex justify-between items-center">
               <span>Task Portfolio {userRole === 'ADMIN' ? '(Admin Mode)' : ''}</span>
               {userRole === 'ADMIN' && <span className="text-xs font-medium bg-primary/20 text-primary px-3 py-1 rounded-full border border-primary/30 uppercase tracking-wider">Public Cloud View</span>}
            </div>
            <div className="divide-y divide-border/30 max-h-[700px] overflow-y-auto custom-scrollbar">
              {fetching ? (
                 <div className="p-20 text-center flex flex-col items-center gap-4">
                    <Loader2 className="h-10 w-10 text-primary animate-spin" />
                    <p className="text-muted-foreground font-medium">Synchronizing with Cloud...</p>
                 </div>
              ) : tasks.length === 0 ? (
                <div className="p-20 text-center text-muted-foreground flex flex-col items-center justify-center gap-4 animate-in">
                  <div className="text-6xl p-6 bg-muted/10 rounded-full mb-2">📋</div>
                  <h3 className="text-xl font-semibold text-foreground">Cloud space is empty</h3>
                  <p className="max-w-xs">Initialize your first task to see the Cloude microservices in action.</p>
                </div>
              ) : (
                <AnimatePresence mode="popLayout">
                  {tasks.map((task) => (
                    <motion.div
                      layout
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      key={task.id}
                      className={`flex items-start gap-4 p-6 transition-all hover:bg-muted/10 group ${
                        task.status === "COMPLETED" ? "opacity-60" : ""
                      }`}
                    >
                      <button
                        onClick={() => handleToggleStatus(task)}
                        className="mt-1 flex-none text-primary/80 hover:text-primary transition-all hover:scale-110"
                      >
                        {task.status === "COMPLETED" ? (
                          <CheckCircle2 className="h-7 w-7" />
                        ) : (
                          <Circle className="h-7 w-7" />
                        )}
                      </button>
                      <div className="flex-1 space-y-1">
                        <h4
                          className={`text-lg font-semibold tracking-tight ${
                            task.status === "COMPLETED" ? "line-through text-muted-foreground" : ""
                          }`}
                        >
                          {task.title}
                        </h4>
                        {task.description && (
                           <p className="text-muted-foreground">
                             {task.description}
                           </p>
                        )}
                        {(userRole === 'ADMIN' && task.username) && (
                           <div className="inline-flex items-center text-[10px] font-bold bg-secondary text-secondary-foreground px-2 py-0.5 rounded-md mt-2 border border-border uppercase tracking-widest leading-none">
                              Owner: {task.username}
                           </div>
                        )}
                      </div>
                      <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => handleDelete(task.id)}
                          className="bg-destructive/10 text-destructive hover:bg-destructive hover:text-white transition-all p-2.5 rounded-xl border border-destructive/20"
                          title="Purge Task"
                        >
                           <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
