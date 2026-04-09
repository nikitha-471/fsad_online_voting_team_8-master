package com.voting.entity;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.*;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;

@Document(collection = "candidates")
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
@Builder
public class Candidate {

    @Id
    private String id;

    @NotBlank(message = "Candidate name is required")
    @Size(min = 2, max = 100, message = "Name must be between 2 and 100 characters")
    private String name;

    @Size(max = 100)
    private String party;

    private String description;

    private String imageUrl;

    @Builder.Default
    private Integer voteCount = 0;

    @CreatedDate
    private LocalDateTime createdAt;
}
