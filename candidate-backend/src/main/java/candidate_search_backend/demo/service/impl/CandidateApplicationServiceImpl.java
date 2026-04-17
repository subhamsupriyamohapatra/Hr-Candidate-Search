package candidate_search_backend.demo.service.impl;

import candidate_search_backend.demo.dto.CandidateApplicationDTO;
import candidate_search_backend.demo.model.CandidateApplication;
import candidate_search_backend.demo.repository.CandidateApplicationRepository;
import candidate_search_backend.demo.service.CandidateApplicationService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.io.IOException;
import java.util.List;
import java.util.stream.Collectors;

@Slf4j
@Service
@RequiredArgsConstructor
public class CandidateApplicationServiceImpl implements CandidateApplicationService {

    private final CandidateApplicationRepository applicationRepository;

    @Override
    @Transactional
    public CandidateApplicationDTO apply(CandidateApplicationDTO dto) {
        log.info("Processing application - requirementId: {}, email: {}, firstName: {}", 
            dto.getRequirementId(), dto.getEmail(), dto.getFirstName());
        
        try {
            if (dto.getRequirementId() != null && applicationRepository.existsByRequirementIdAndEmail(dto.getRequirementId(), dto.getEmail())) {
                throw new RuntimeException("You have already applied to this requirement");
            }
            
            CandidateApplication application = CandidateApplication.builder()
                    .firstName(dto.getFirstName())
                    .middleName(dto.getMiddleName())
                    .lastName(dto.getLastName())
                    .email(dto.getEmail())
                    .phone(dto.getPhone())
                    .experience(dto.getExperience())
                    .skills(dto.getSkills())
                    .linkedIn(dto.getLinkedIn())
                    .portfolio(dto.getPortfolio())
                    .requirementId(dto.getRequirementId())
                    .build();
            
            if (dto.getResume() != null && !dto.getResume().isEmpty()) {
                try {
                    application.setResume(dto.getResume().getBytes());
                    application.setResumeFileName(dto.getResume().getOriginalFilename());
                    application.setResumeContentType(dto.getResume().getContentType());
                } catch (IOException e) {
                    log.error("Error storing resume file", e);
                    throw new RuntimeException("Failed to store resume file");
                }
            }
            
            log.info("About to save application to database");
            CandidateApplication saved = applicationRepository.save(application);
            log.info("Application saved with id: {}", saved.getId());
            
            return mapToDTO(saved);
        } catch (Exception e) {
            log.error("Error in apply: ", e);
            throw e;
        }
    }

    @Override
    public List<CandidateApplicationDTO> getApplicationsByRequirement(Long requirementId) {
        log.info("Fetching applications for requirement id: {}", requirementId);
        return applicationRepository.findByRequirementId(requirementId)
                .stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    @Override
    public List<CandidateApplicationDTO> getAllApplications() {
        log.info("Fetching all applications");
        return applicationRepository.findAll()
                .stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    @Override
    public CandidateApplicationDTO getApplicationById(Long id) {
        log.info("Fetching application by id: {}", id);
        return applicationRepository.findById(id)
                .map(this::mapToDTO)
                .orElse(null);
    }

    private CandidateApplicationDTO mapToDTO(CandidateApplication application) {
        return CandidateApplicationDTO.builder()
                .id(application.getId())
                .firstName(application.getFirstName())
                .middleName(application.getMiddleName())
                .lastName(application.getLastName())
                .email(application.getEmail())
                .phone(application.getPhone())
                .experience(application.getExperience())
                .skills(application.getSkills())
                .linkedIn(application.getLinkedIn())
                .portfolio(application.getPortfolio())
                .resumeBytes(application.getResume())
                .resumeFileName(application.getResumeFileName())
                .resumeContentType(application.getResumeContentType())
                .requirementId(application.getRequirementId())
                .appliedAt(application.getAppliedAt())
                .build();
    }
}