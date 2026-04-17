package candidate_search_backend.demo.repository;

import candidate_search_backend.demo.model.Requirement;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface RequirementRepository extends JpaRepository<Requirement , Long> {
    List<Requirement> findByStatus(Requirement.Status status);

    List<Requirement> findByPriority(Requirement.Priority priority);

    List<Requirement> findByDepartment(String department);

    List<Requirement> findByLocation(String location);
}
