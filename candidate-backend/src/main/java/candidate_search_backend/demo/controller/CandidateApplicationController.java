package candidate_search_backend.demo.controller;

import candidate_search_backend.demo.dto.CandidateApplicationDTO;
import candidate_search_backend.demo.service.CandidateApplicationService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.core.io.ByteArrayResource;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@Slf4j
@RestController
@RequestMapping("/api/applications")
@RequiredArgsConstructor
public class CandidateApplicationController {

    private final CandidateApplicationService applicationService;

    @PostMapping
    public ResponseEntity<CandidateApplicationDTO> apply(
            @Valid @ModelAttribute CandidateApplicationDTO dto) {
        log.info("API: POST /api/applications - Submitting application for requirement: {}", dto.getRequirementId());
        CandidateApplicationDTO created = applicationService.apply(dto);
        log.info("API: POST /api/applications - Application submitted successfully");
        return ResponseEntity.ok(created);
    }

    @GetMapping("/requirement/{requirementId}")
    public ResponseEntity<List<CandidateApplicationDTO>> getByRequirement(@PathVariable Long requirementId) {
        log.info("API: GET /api/applications/requirement/{} - Fetching applications", requirementId);
        List<CandidateApplicationDTO> applications = applicationService.getApplicationsByRequirement(requirementId);
        log.info("API: GET /api/applications/requirement/{} - Found {} applications", requirementId, applications.size());
        return ResponseEntity.ok(applications);
    }

    @GetMapping
    public ResponseEntity<List<CandidateApplicationDTO>> getAll() {
        log.info("API: GET /api/applications - Fetching all applications");
        List<CandidateApplicationDTO> applications = applicationService.getAllApplications();
        log.info("API: GET /api/applications - Found {} applications", applications.size());
        return ResponseEntity.ok(applications);
    }

    @GetMapping("/{id}")
    public ResponseEntity<CandidateApplicationDTO> getById(@PathVariable Long id) {
        log.info("API: GET /api/applications/{} - Fetching application", id);
        List<CandidateApplicationDTO> applications = applicationService.getAllApplications();
        CandidateApplicationDTO application = applications.stream()
                .filter(a -> a.getId().equals(id))
                .findFirst()
                .orElse(null);
        return ResponseEntity.ok(application);
    }

    @GetMapping("/{id}/resume")
    public ResponseEntity<Resource> downloadResume(@PathVariable Long id) {
        log.info("API: GET /api/applications/{}/resume - Downloading resume", id);
        CandidateApplicationDTO application = applicationService.getApplicationById(id);
        
        if (application == null || application.getResumeBytes() == null) {
            return ResponseEntity.notFound().build();
        }
        
        ByteArrayResource resource = new ByteArrayResource(application.getResumeBytes());
        
        String contentType = application.getResumeContentType();
        if (contentType == null) {
            contentType = "application/octet-stream";
        }
        
        String filename = application.getResumeFileName();
        if (filename == null) {
            filename = "resume.pdf";
        }
        
        return ResponseEntity.ok()
                .contentType(MediaType.parseMediaType(contentType))
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"" + filename + "\"")
                .body(resource);
    }
}