package com.voting.controller;

import com.voting.dto.ApiResponse;
import com.voting.dto.CandidateDTO;
import com.voting.service.CandidateService;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/candidates")
public class CandidateController {

    private final CandidateService candidateService;

    public CandidateController(CandidateService candidateService) {
        this.candidateService = candidateService;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<Page<CandidateDTO>>> getAllCandidates(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "name") String sortBy,
            @RequestParam(defaultValue = "asc") String direction,
            @RequestParam(required = false) String search) {
        return ResponseEntity.ok(candidateService.getAllCandidates(page, size, sortBy, direction, search));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<CandidateDTO>> getCandidateById(@PathVariable String id) {
        return ResponseEntity.ok(candidateService.getCandidateById(id));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<CandidateDTO>> createCandidate(@Valid @RequestBody CandidateDTO dto) {
        return ResponseEntity.status(HttpStatus.CREATED).body(candidateService.createCandidate(dto));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<CandidateDTO>> updateCandidate(
            @PathVariable String id, @Valid @RequestBody CandidateDTO dto) {
        return ResponseEntity.ok(candidateService.updateCandidate(id, dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteCandidate(@PathVariable String id) {
        return ResponseEntity.ok(candidateService.deleteCandidate(id));
    }
}
