package candidate_search_backend.demo.controller;

import candidate_search_backend.demo.dto.CandidateApplicationDTO;
import candidate_search_backend.demo.dto.RequirementDTO;
import candidate_search_backend.demo.service.RequirementService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@Slf4j
@RestController
@RequestMapping("/api/requirements")
@RequiredArgsConstructor
public class RequirementController {

    private final RequirementService requirementService;

    @PostMapping
    public ResponseEntity<RequirementDTO> create(@Valid @RequestBody RequirementDTO dto) {
        log.info("API: POST /api/requirements - Creating requirement: {}", dto.getJobTitle());
        RequirementDTO created = requirementService.create(dto);
        log.info("API: POST /api/requirements - Created successfully with id: {}", created.getId());
        return ResponseEntity.ok(created);
    }

    @GetMapping("/all")
    public ResponseEntity<List<RequirementDTO>> getAll() {
        log.info("API: GET /api/requirements - Fetching all requirements");
        List<RequirementDTO> requirements = requirementService.getAll();
        log.info("API: GET /api/requirements - Returned {} records", requirements.size());
        return ResponseEntity.ok(requirements);
    }

    @GetMapping("/{id}")
    public ResponseEntity<RequirementDTO> getById(@PathVariable Long id) {
        log.info("API: GET /api/requirements/{} - Fetching requirement by id", id);
        RequirementDTO requirement = requirementService.getById(id);
        log.info("API: GET /api/requirements/{} - Found: {}", id, requirement.getJobTitle());
        return ResponseEntity.ok(requirement);
    }

    @PutMapping("/{id}")
    public ResponseEntity<RequirementDTO> update(@PathVariable Long id, @RequestBody RequirementDTO dto) {
        log.info("API: PUT /api/requirements/{} - Updating requirement", id);
        RequirementDTO updated = requirementService.update(id, dto);
        log.info("API: PUT /api/requirements/{} - Updated successfully: {}", id, updated.getJobTitle());
        return ResponseEntity.ok(updated);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        log.info("API: DELETE /api/requirements/{} - Deleting requirement", id);
        requirementService.delete(id);
        log.info("API: DELETE /api/requirements/{} - Deleted successfully", id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/status/{status}")
    public ResponseEntity<List<RequirementDTO>> getByStatus(@PathVariable String status) {
        log.info("API: GET /api/requirements/status/{} - Filtering by status", status);
        List<RequirementDTO> requirements = requirementService.getByStatus(status);
        log.info("API: GET /api/requirements/status/{} - Found {} records", status, requirements.size());
        return ResponseEntity.ok(requirements);
    }

    @GetMapping("/department/{department}")
    public ResponseEntity<List<RequirementDTO>> getByDepartment(@PathVariable String department) {
        log.info("API: GET /api/requirements/department/{} - Filtering by department", department);
        List<RequirementDTO> requirements = requirementService.getByDepartment(department);
        log.info("API: GET /api/requirements/department/{} - Found {} records", department, requirements.size());
        return ResponseEntity.ok(requirements);
    }

    @GetMapping("/match/{id}")
    public ResponseEntity<List<CandidateApplicationDTO>> getMatchedCandidates(@PathVariable Long id) {
        log.info("API: GET /api/requirements/match/{} - Fetching candidates", id);
        List<CandidateApplicationDTO> candidates = requirementService.getCandidatesByRequirement(id);
        log.info("API: GET /api/requirements/match/{} - Found {} candidates", id, candidates.size());
        return ResponseEntity.ok(candidates);
    }
}
