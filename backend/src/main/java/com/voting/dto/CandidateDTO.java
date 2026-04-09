package com.voting.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CandidateDTO {
    private String id;

    @NotBlank(message = "Candidate name is required")
    @Size(min = 2, max = 100)
    private String name;

    private String party;
    private String description;
    private String imageUrl;
    private Integer voteCount;
}
