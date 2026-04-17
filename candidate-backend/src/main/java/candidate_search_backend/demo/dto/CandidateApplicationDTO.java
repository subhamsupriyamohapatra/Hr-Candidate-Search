package candidate_search_backend.demo.dto;

import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CandidateApplicationDTO {
    
    private Long id;

    @NotBlank(message = "First name is required")
    @Size(min = 2, max = 50, message = "First name must be between 2 and 50 characters")
    private String firstName;

    @Size(max = 50, message = "Middle name must not exceed 50 characters")
    private String middleName;

    @NotBlank(message = "Last name is required")
    @Size(min = 2, max = 50, message = "Last name must be between 2 and 50 characters")
    private String lastName;

    @NotBlank(message = "Email is required")
    @Email(message = "Invalid email format")
    private String email;

    @NotBlank(message = "Phone number is required")
    @Pattern(regexp = "^[+]?[(]?[0-9]{1,4}[)]?[-\\s.]?[(]?[0-9]{1,4}[)]?[-\s.]?[0-9]{1,9}$", 
            message = "Invalid phone number format")
    private String phone;

    @NotBlank(message = "Experience is required")
    @Size(min = 1, max = 2, message = "Experience must be between 10 and 500 characters")
    private String experience;

    @NotBlank(message = "At least one skill is required")
    @Size(min = 2, max = 500, message = "Skills must be between 2 and 500 characters")
    private String skills;

    @Size(max = 100, message = "LinkedIn URL must not exceed 100 characters")
    @Pattern(regexp = "^$|https?://(www\\.)?linkedin\\.com/in/[a-zA-Z0-9_-]+/?$", 
            message = "Invalid LinkedIn URL format")
    private String linkedIn;

    @Size(max = 100, message = "Portfolio URL must not exceed 100 characters")
    @Pattern(regexp = "^$|https?://.*", message = "Invalid portfolio URL format")
    private String portfolio;

    private MultipartFile resume;

    private byte[] resumeBytes;
    
    private String resumeFileName;
    
    private String resumeContentType;

    @NotNull(message = "Requirement ID is required")
    private Long requirementId;

    private LocalDateTime appliedAt;
}