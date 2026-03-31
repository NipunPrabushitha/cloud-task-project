package lk.vish.taskservice.service;

import lk.vish.taskservice.entity.Task;
import lk.vish.taskservice.repository.TaskRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class TaskService {

    private final TaskRepository repository;

    public Task createTask(Task task) {
        return repository.save(task);
    }

    public List<Task> getAllTasks() {
        return repository.findAll();
    }

    public Task updateTask(String id, Task updatedTask) {
        return repository.findById(id).map(task -> {
            task.setTitle(updatedTask.getTitle());
            task.setDescription(updatedTask.getDescription());
            task.setStatus(updatedTask.getStatus());
            if (updatedTask.getUsername() != null) {
                task.setUsername(updatedTask.getUsername());
            }
            return repository.save(task);
        }).orElseThrow(() -> new RuntimeException("Task not found with id: " + id));
    }

    public void deleteTask(String id) {
        try {
            repository.deleteById(id);
        } catch (Exception e) {
            System.err.println("Error deleting task: " + e.getMessage());
            // Don't throw to avoid 500 if not absolutely necessary
        }
    }
}
