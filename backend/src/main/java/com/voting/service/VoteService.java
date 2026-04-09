package com.voting.service;

import com.voting.dto.ApiResponse;
import com.voting.dto.CandidateDTO;
import com.voting.entity.Candidate;
import com.voting.entity.User;
import com.voting.entity.Vote;
import com.voting.exception.DuplicateVoteException;
import com.voting.exception.ResourceNotFoundException;
import com.voting.repository.CandidateRepository;
import com.voting.repository.UserRepository;
import com.voting.repository.VoteRepository;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class VoteService {

    private final VoteRepository voteRepository;
    private final UserRepository userRepository;
    private final CandidateRepository candidateRepository;

    public VoteService(VoteRepository voteRepository,
                       UserRepository userRepository,
                       CandidateRepository candidateRepository) {
        this.voteRepository = voteRepository;
        this.userRepository = userRepository;
        this.candidateRepository = candidateRepository;
    }

    public ApiResponse<String> castVote(String candidateId) {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        // Check if user has already voted
        if (user.getHasVoted() || voteRepository.existsByUserId(user.getId())) {
            throw new DuplicateVoteException("You have already cast your vote. Each user can only vote once.");
        }

        // Check candidate exists
        Candidate candidate = candidateRepository.findById(candidateId)
                .orElseThrow(() -> new ResourceNotFoundException("Candidate not found with id: " + candidateId));

        // Cast vote
        Vote vote = Vote.builder()
                .userId(user.getId())
                .candidateId(candidateId)
                .build();
        voteRepository.save(vote);

        // Update candidate vote count
        candidate.setVoteCount(candidate.getVoteCount() + 1);
        candidateRepository.save(candidate);

        // Mark user as voted
        user.setHasVoted(true);
        userRepository.save(user);

        return ApiResponse.success("Vote cast successfully for " + candidate.getName());
    }

    public ApiResponse<List<CandidateDTO>> getResults() {
        List<CandidateDTO> results = candidateRepository.findAllByOrderByVoteCountDesc()
                .stream()
                .map(c -> CandidateDTO.builder()
                        .id(c.getId())
                        .name(c.getName())
                        .party(c.getParty())
                        .description(c.getDescription())
                        .imageUrl(c.getImageUrl())
                        .voteCount(c.getVoteCount())
                        .build())
                .toList();

        return ApiResponse.success("Results retrieved", results);
    }
}
