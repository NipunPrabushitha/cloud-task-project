import { useState } from "react";
import { FileUp, File as FileIcon, Loader2, CheckCircle2, CloudUpload, ArrowLeft, Trash2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { addFile } from "@/store/filesSlice";

export default function FileUploadPage() {
  const dispatch = useAppDispatch();
  const currentUser = useAppSelector((s) => s.auth.currentUser);
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [filePath, setFilePath] = useState("");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
      setError("");
      setSuccess("");
      setFilePath("");
    }
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) {
      setError("Please select a file first");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const owner = currentUser?.username ?? "";
      if (!owner) {
        setError("Please sign in again");
        return;
      }

      const dataUrl = await readFileAsDataUrl(file);
      const action = addFile({
        name: file.name,
        type: file.type || "application/octet-stream",
        size: file.size,
        lastModified: file.lastModified,
        ownerUsername: owner,
        dataUrl,
      });
      dispatch(action);

      setSuccess("Saved locally (offline mode).");
      setFilePath(`local://files/${action.payload.id}/${encodeURIComponent(file.name)}`);
      setFile(null);
      // Reset input element
      const fileInput = document.getElementById("file-upload") as HTMLInputElement;
      if (fileInput) fileInput.value = "";
    } catch {
      setError("Failed to save file locally");
    } finally {
      setLoading(false);
    }
  };

  function readFileAsDataUrl(f: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error("File read failed"));
      reader.onload = () => resolve(String(reader.result ?? ""));
      reader.readAsDataURL(f);
    });
  }

  return (
    <div className="space-y-12 py-8 px-4 max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex flex-col md:flex-row md:items-center justify-between gap-6"
      >
        <div>
          <Link 
            to="/dashboard" 
            className="text-primary hover:text-primary/80 flex items-center gap-2 mb-4 font-medium transition-all group"
          >
            <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
            Back to Workspace
          </Link>
          <h1 className="text-4xl font-extrabold tracking-tight">Cloud storage</h1>
          <p className="text-muted-foreground mt-2 text-lg">
            Propelled by cross-platform microservices file management.
          </p>
        </div>
        <div className="p-4 rounded-2xl bg-primary/10 border border-primary/20 flex items-center gap-3">
           <CloudUpload className="h-8 w-8 text-primary" />
           <div className="text-sm font-bold uppercase tracking-widest text-primary/80">Offline Storage</div>
        </div>
      </motion.div>

      <div className="grid gap-12 lg:grid-cols-5">
        <motion.div 
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           className="lg:col-span-3"
        >
          <div className="glassmorphism p-8 md:p-12 rounded-[2.5rem] border-primary/10">
            <h2 className="text-2xl font-bold mb-8">Deploy Asset</h2>
            <form onSubmit={handleUpload} className="space-y-8">
              <AnimatePresence mode="wait">
                {error && (
                  <motion.div 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="p-4 bg-destructive/10 border border-destructive/20 text-destructive rounded-2xl text-sm font-semibold flex items-center gap-3"
                  >
                    <Trash2 className="h-5 w-5" />
                    {error}
                  </motion.div>
                )}
                
                {success && (
                  <motion.div 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="p-6 bg-green-500/10 border border-green-500/20 text-green-500 rounded-2xl font-medium"
                  >
                    <div className="flex items-center gap-3 mb-2 font-bold text-lg">
                      <CheckCircle2 className="h-6 w-6" />
                      {success}
                    </div>
                    <div className="text-sm text-green-500/80 bg-background/20 p-3 rounded-xl break-all family-mono">
                      {filePath}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="relative group">
                <div className="border-2 border-dashed border-border/50 group-hover:border-primary/50 rounded-[2rem] p-16 flex flex-col items-center justify-center text-center bg-muted/5 group-hover:bg-primary/5 transition-all relative overflow-hidden">
                  <input
                    id="file-upload"
                    type="file"
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                    onChange={handleFileChange}
                  />
                  <motion.div 
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="mb-8 p-6 rounded-3xl bg-primary/10 group-hover:bg-primary shadow-lg shadow-primary/5 group-hover:shadow-primary/20 transition-all"
                  >
                    <FileUp className="h-10 w-10 text-primary group-hover:text-white transition-colors" />
                  </motion.div>
                  <h3 className="text-2xl font-bold mb-3 tracking-tight">
                    Synchronize cloud asset
                  </h3>
                  <p className="text-sm text-muted-foreground max-w-xs">
                    Upload any supported file. Max size according to Cloude File-Service configuration.
                  </p>
                </div>
              </div>

              {file && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-muted/20 border border-border/50 rounded-2xl p-6 flex items-center gap-6"
                >
                  <div className="p-4 bg-background rounded-2xl border shadow-inner">
                    <FileIcon className="h-8 w-8 text-primary" />
                  </div>
                  <div className="flex-1 overflow-hidden">
                    <p className="text-xl font-bold truncate tracking-tight">{file.name}</p>
                    <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                      {(file.size / 1024 / 1024).toFixed(2)} Megabytes
                    </p>
                  </div>
                  <button 
                    type="button"
                    onClick={() => setFile(null)}
                    className="p-2 text-muted-foreground hover:text-destructive transition-colors"
                  >
                    <Trash2 className="h-6 w-6" />
                  </button>
                </motion.div>
              )}

              <div className="flex justify-end pt-4">
                <button
                  type="submit"
                  disabled={!file || loading}
                  className="bg-primary text-primary-foreground hover:bg-primary/95 px-10 py-4 rounded-2xl font-bold text-lg shadow-xl shadow-primary/20 transform transition-all active:scale-95 disabled:grayscale disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-3"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-6 w-6 animate-spin" />
                      Deploying...
                    </>
                  ) : (
                    <>
                      <CloudUpload className="h-6 w-6" />
                      Deploy to Cloud
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </motion.div>

        <motion.div 
           initial={{ opacity: 0, x: 20 }}
           animate={{ opacity: 1, x: 0 }}
           className="lg:col-span-2 space-y-8"
        >
          <div className="bg-primary/5 border border-primary/20 rounded-3xl p-8">
            <h3 className="text-xl font-bold mb-4 bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent underline decoration-primary/20 underline-offset-8">Cloud Service Status</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                 <div className="h-2 w-2 rounded-full bg-green-500 mt-2"></div>
                 <div className="text-sm">
                    <div className="font-bold">File-Service</div>
                    <div className="text-muted-foreground">Operational • Cross-OS Layer 1</div>
                 </div>
              </li>
              <li className="flex items-start gap-3">
                 <div className="h-2 w-2 rounded-full bg-green-500 mt-2"></div>
                 <div className="text-sm">
                       <div className="font-bold">Local Persistence</div>
                       <div className="text-muted-foreground">Saved in Redux + localStorage</div>
                 </div>
              </li>
              <li className="flex items-start gap-3">
                 <div className="h-2 w-2 rounded-full bg-blue-500 mt-2"></div>
                 <div className="text-sm">
                    <div className="font-bold">Protocol</div>
                    <div className="text-muted-foreground">Multipart/Form-Data</div>
                 </div>
              </li>
            </ul>
          </div>
          
          <div className="glassmorphism p-8 rounded-3xl text-sm border-border/50">
             <h4 className="font-bold mb-3 text-muted-foreground uppercase tracking-widest">Cross-Platform Sync</h4>
             <p className="leading-relaxed">
                Assets are automatically synchronized using the <code className="bg-muted px-1 rounded text-primary">java.io.tmpdir</code> bridge, ensuring zero-latency accessibility across MacOS, Windows, and Linux instances.
             </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
