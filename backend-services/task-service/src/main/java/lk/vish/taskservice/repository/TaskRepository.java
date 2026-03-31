package lk.vish.taskservice.repository;

import lk.vish.taskservice.entity.Task;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface TaskRepository extends MongoRepository<Task, String> {
}
