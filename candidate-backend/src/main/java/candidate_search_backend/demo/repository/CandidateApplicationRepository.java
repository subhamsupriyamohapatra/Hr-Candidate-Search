package candidate_search_backend.demo.repository;

import candidate_search_backend.demo.model.CandidateApplication;
import candidate_search_backend.demo.model.Requirement;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CandidateApplicationRepository extends JpaRepository<CandidateApplication, Long> {
    List<CandidateApplication> findByRequirementId(Long requirementId);
    
    List<CandidateApplication> findByEmail(String email);
    
    boolean existsByRequirementIdAndEmail(Long requirementId, String email);
}