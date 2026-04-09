package com.voting.controller;

import com.voting.dto.ApiResponse;
import com.voting.dto.CandidateDTO;
import com.voting.dto.VoteRequest;
import com.voting.service.VoteService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class VoteController {

    private final VoteService voteService;

    public VoteController(VoteService voteService) {
        this.voteService = voteService;
    }

    @PostMapping("/vote")
    public ResponseEntity<ApiResponse<String>> castVote(@Valid @RequestBody VoteRequest request) {
        return ResponseEntity.ok(voteService.castVote(request.getCandidateId()));
    }

    @GetMapping("/results")
    public ResponseEntity<ApiResponse<List<CandidateDTO>>> getResults() {
        return ResponseEntity.ok(voteService.getResults());
    }
}
