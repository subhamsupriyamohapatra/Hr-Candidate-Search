package candidate_search_backend.demo.dto;
import candidate_search_backend.demo.model.Requirement;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class RequirementDTO {

    private Long id;

    @NotBlank(message = "Job title is required")
    private String jobTitle;

    private String description;
    private String department;
    private String location;
    private String experience;
    private String salaryMin;
    private String salaryMax;
    private String skills;
    private String status;
    private String priority;
    private String employmentType;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public static RequirementDTO fromEntity(Requirement requirement) {
        return RequirementDTO.builder()
                .id(requirement.getRequirement_id())
                .jobTitle(requirement.getJobTitle())
                .description(requirement.getDescription())
                .department(requirement.getDepartment())
                .location(requirement.getLocation())
                .experience(requirement.getExperience())
                .salaryMin(requirement.getSalaryMin())
                .salaryMax(requirement.getSalaryMax())
                .skills(requirement.getSkills())
                .status(requirement.getStatus() != null ? requirement.getStatus().name() : null)
                .priority(requirement.getPriority() != null ? requirement.getPriority().name() : null)
                .employmentType(requirement.getEmploymentType())
                .createdAt(requirement.getCreatedAt())
                .updatedAt(requirement.getUpdatedAt())
                .build();
    }
}

