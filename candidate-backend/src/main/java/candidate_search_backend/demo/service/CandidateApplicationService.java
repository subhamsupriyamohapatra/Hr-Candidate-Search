package candidate_search_backend.demo.service;

import candidate_search_backend.demo.dto.CandidateApplicationDTO;
import java.util.List;

public interface CandidateApplicationService {
    CandidateApplicationDTO apply(CandidateApplicationDTO dto);
    
    List<CandidateApplicationDTO> getApplicationsByRequirement(Long requirementId);
    
    List<CandidateApplicationDTO> getAllApplications();
    
    CandidateApplicationDTO getApplicationById(Long id);
}