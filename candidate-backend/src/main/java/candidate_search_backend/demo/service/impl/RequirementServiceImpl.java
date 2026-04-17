package candidate_search_backend.demo.service.impl;

import candidate_search_backend.demo.dto.CandidateApplicationDTO;
import candidate_search_backend.demo.dto.RequirementDTO;
import candidate_search_backend.demo.model.CandidateApplication;
import candidate_search_backend.demo.model.Requirement;
import candidate_search_backend.demo.repository.CandidateApplicationRepository;
import candidate_search_backend.demo.repository.RequirementRepository;
import candidate_search_backend.demo.service.RequirementService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Slf4j
@Service
@RequiredArgsConstructor
public class RequirementServiceImpl implements RequirementService {

    private final RequirementRepository requirementRepository;
    private final CandidateApplicationRepository candidateApplicationRepository;

    @Override
    public RequirementDTO create(RequirementDTO dto) {
        log.info("Creating new requirement with job title: {}", dto.getJobTitle());
        Requirement req = mapToEntity(dto);
        Requirement saved = requirementRepository.save(req);
        log.info("Requirement created successfully with id: {}", saved.getRequirement_id());
        return RequirementDTO.fromEntity(saved);
    }

    @Override
    public List<RequirementDTO> getAll() {
        log.info("Fetching all requirements");
        List<RequirementDTO> requirements = requirementRepository.findAll().stream()
                .map(RequirementDTO::fromEntity)
                .collect(Collectors.toList());
        log.info("Retrieved {} requirements from database", requirements.size());
        return requirements;
    }

    @Override
    public RequirementDTO getById(Long id) {
        log.info("Fetching requirement with id: {}", id);
        Requirement req = requirementRepository.findById(id)
                .orElseThrow(() -> {
                    log.error("Requirement not found with id: {}", id);
                    return new RuntimeException("Requirement not found with id: " + id);
                });
        log.info("Requirement fetched successfully: {}", req.getJobTitle());
        return RequirementDTO.fromEntity(req);
    }

    @Override
    public RequirementDTO update(Long id, RequirementDTO dto) {
        log.info("Updating requirement with id: {}", id);
        Requirement existing = requirementRepository.findById(id)
                .orElseThrow(() -> {
                    log.error("Requirement not found for update with id: {}", id);
                    return new RuntimeException("Requirement not found with id: " + id);
                });

        existing.setJobTitle(dto.getJobTitle());
        existing.setDescription(dto.getDescription());
        existing.setDepartment(dto.getDepartment());
        existing.setLocation(dto.getLocation());
        existing.setExperience(dto.getExperience());
        existing.setSalaryMin(dto.getSalaryMin());
        existing.setSalaryMax(dto.getSalaryMax());
        existing.setSkills(dto.getSkills());
        existing.setEmploymentType(dto.getEmploymentType());

        if (dto.getStatus() != null) {
            existing.setStatus(Requirement.Status.valueOf(dto.getStatus()));
            log.debug("Status updated to: {}", dto.getStatus());
        }
        if (dto.getPriority() != null) {
            existing.setPriority(Requirement.Priority.valueOf(dto.getPriority()));
            log.debug("Priority updated to: {}", dto.getPriority());
        }

        Requirement updated = requirementRepository.save(existing);
        log.info("Requirement updated successfully: {}", updated.getJobTitle());
        return RequirementDTO.fromEntity(updated);
    }

    @Override
    public void delete(Long id) {
        log.info("Deleting requirement with id: {}", id);
        if (!requirementRepository.existsById(id)) {
            log.error("Requirement not found for deletion with id: {}", id);
            throw new RuntimeException("Requirement not found with id: " + id);
        }
        requirementRepository.deleteById(id);
        log.info("Requirement deleted successfully with id: {}", id);
    }

    @Override
    public List<RequirementDTO> getByStatus(String status) {
        log.info("Fetching requirements by status: {}", status);
        List<RequirementDTO> requirements = requirementRepository.findByStatus(Requirement.Status.valueOf(status)).stream()
                .map(RequirementDTO::fromEntity)
                .collect(Collectors.toList());
        log.info("Retrieved {} requirements with status: {}", requirements.size(), status);
        return requirements;
    }

    @Override
    public List<RequirementDTO> getByDepartment(String department) {
        log.info("Fetching requirements by department: {}", department);
        List<RequirementDTO> requirements = requirementRepository.findByDepartment(department).stream()
                .map(RequirementDTO::fromEntity)
                .collect(Collectors.toList());
        log.info("Retrieved {} requirements from department: {}", requirements.size(), department);
        return requirements;
    }

    @Override
    public List<RequirementDTO> getByLocation(String location) {
        log.info("Fetching requirements by location: {}", location);
        List<RequirementDTO> requirements = requirementRepository.findByLocation(location).stream()
                .map(RequirementDTO::fromEntity)
                .collect(Collectors.toList());
        log.info("Retrieved {} requirements from location: {}", requirements.size(), location);
        return requirements;
    }

    private Requirement mapToEntity(RequirementDTO dto) {
        return Requirement.builder()
                .jobTitle(dto.getJobTitle())
                .description(dto.getDescription())
                .department(dto.getDepartment())
                .location(dto.getLocation())
                .experience(dto.getExperience())
                .salaryMin(dto.getSalaryMin())
                .salaryMax(dto.getSalaryMax())
                .skills(dto.getSkills())
                .employmentType(dto.getEmploymentType())
                .status(dto.getStatus() != null ? Requirement.Status.valueOf(dto.getStatus()) : Requirement.Status.ACTIVE)
                .priority(dto.getPriority() != null ? Requirement.Priority.valueOf(dto.getPriority()) : Requirement.Priority.MEDIUM)
                .build();
    }

    @Override
    public List<CandidateApplicationDTO> getCandidatesByRequirement(Long requirementId) {
        log.info("Fetching candidates for requirement id: {}", requirementId);
        Requirement requirement = requirementRepository.findById(requirementId)
                .orElseThrow(() -> {
                    log.error("Requirement not found with id: {}", requirementId);
                    return new RuntimeException("Requirement not found with id: " + requirementId);
                });
        
        List<CandidateApplication> candidates = candidateApplicationRepository.findByRequirementId(requirementId);
        log.info("Found {} candidates for requirement: {}", candidates.size(), requirement.getJobTitle());
        
        return candidates.stream()
                .map(this::mapToCandidateDTO)
                .collect(Collectors.toList());
    }

    private CandidateApplicationDTO mapToCandidateDTO(CandidateApplication entity) {
        String fullName = entity.getFirstName() + (entity.getMiddleName() != null ? " " + entity.getMiddleName() : "") + " " + entity.getLastName();
        return CandidateApplicationDTO.builder()
                .id(entity.getId())
                .firstName(entity.getFirstName())
                .middleName(entity.getMiddleName())
                .lastName(entity.getLastName())
                .email(entity.getEmail())
                .phone(entity.getPhone())
                .experience(entity.getExperience())
                .skills(entity.getSkills())
                .linkedIn(entity.getLinkedIn())
                .portfolio(entity.getPortfolio())
                .requirementId(entity.getRequirementId())
                .appliedAt(entity.getAppliedAt())
                .build();
    }
}
