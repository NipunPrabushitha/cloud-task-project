const STORAGE_KEY = "cloude.offline.v1";

export type PersistedState = {
  auth: {
    currentUser: { username: string; name: string; role: "USER" | "ADMIN" } | null;
  };
  users: {
    users: Array<{ username: string; password: string; name: string; role: "USER" | "ADMIN" }>;
  };
  tasks: {
    tasks: Array<{
      id: string;
      title: string;
      description: string;
      status: "PENDING" | "COMPLETED";
      ownerUsername: string;
      createdAt: string;
    }>;
  };
  files: {
    files: Array<{
      id: string;
      name: string;
      type: string;
      size: number;
      lastModified: number;
      ownerUsername: string;
      createdAt: string;
      dataUrl?: string;
    }>;
  };
};

export function loadPersistedState(): PersistedState | undefined {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return undefined;
    return JSON.parse(raw) as PersistedState;
  } catch {
    return undefined;
  }
}

export function savePersistedState(state: PersistedState) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

