package candidate_search_backend.demo.service;

import candidate_search_backend.demo.dto.CandidateApplicationDTO;
import candidate_search_backend.demo.dto.RequirementDTO;

import java.util.List;

public interface RequirementService {
    RequirementDTO create(RequirementDTO dto);

    List<RequirementDTO> getAll();

    RequirementDTO getById(Long id);

    RequirementDTO update(Long id, RequirementDTO dto);

    void delete(Long id);

    List<RequirementDTO> getByStatus(String status);

    List<RequirementDTO> getByDepartment(String department);

    List<RequirementDTO> getByLocation(String location);
    
    List<CandidateApplicationDTO> getCandidatesByRequirement(Long requirementId);
}
