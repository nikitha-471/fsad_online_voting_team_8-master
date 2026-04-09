package com.voting.service;

import com.voting.dto.ApiResponse;
import com.voting.dto.CandidateDTO;
import com.voting.entity.Candidate;
import com.voting.exception.ResourceNotFoundException;
import com.voting.repository.CandidateRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CandidateService {

    private final CandidateRepository candidateRepository;

    public CandidateService(CandidateRepository candidateRepository) {
        this.candidateRepository = candidateRepository;
    }

    public ApiResponse<Page<CandidateDTO>> getAllCandidates(int page, int size, String sortBy, String direction, String search) {
        Sort sort = direction.equalsIgnoreCase("desc")
                ? Sort.by(sortBy).descending()
                : Sort.by(sortBy).ascending();
        Pageable pageable = PageRequest.of(page, size, sort);

        Page<Candidate> candidates;
        if (search != null && !search.trim().isEmpty()) {
            candidates = candidateRepository.findByNameContainingIgnoreCaseOrPartyContainingIgnoreCase(
                    search.trim(), search.trim(), pageable);
        } else {
            candidates = candidateRepository.findAll(pageable);
        }

        Page<CandidateDTO> dtoPage = candidates.map(this::toDTO);
        return ApiResponse.success("Candidates retrieved", dtoPage);
    }

    public ApiResponse<CandidateDTO> getCandidateById(String id) {
        Candidate candidate = candidateRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Candidate not found with id: " + id));
        return ApiResponse.success("Candidate retrieved", toDTO(candidate));
    }

    public ApiResponse<CandidateDTO> createCandidate(CandidateDTO dto) {
        Candidate candidate = Candidate.builder()
                .name(dto.getName())
                .party(dto.getParty())
                .description(dto.getDescription())
                .imageUrl(dto.getImageUrl())
                .voteCount(0)
                .build();

        candidate = candidateRepository.save(candidate);
        return ApiResponse.success("Candidate created successfully", toDTO(candidate));
    }

    public ApiResponse<CandidateDTO> updateCandidate(String id, CandidateDTO dto) {
        Candidate candidate = candidateRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Candidate not found with id: " + id));

        candidate.setName(dto.getName());
        candidate.setParty(dto.getParty());
        candidate.setDescription(dto.getDescription());
        candidate.setImageUrl(dto.getImageUrl());

        candidate = candidateRepository.save(candidate);
        return ApiResponse.success("Candidate updated successfully", toDTO(candidate));
    }

    public ApiResponse<Void> deleteCandidate(String id) {
        if (!candidateRepository.existsById(id)) {
            throw new ResourceNotFoundException("Candidate not found with id: " + id);
        }
        candidateRepository.deleteById(id);
        return ApiResponse.success("Candidate deleted successfully");
    }

    public List<CandidateDTO> getLeaderboard(int top) {
        return candidateRepository.findTop10ByOrderByVoteCountDesc()
                .stream().limit(top).map(this::toDTO).toList();
    }

    private CandidateDTO toDTO(Candidate candidate) {
        return CandidateDTO.builder()
                .id(candidate.getId())
                .name(candidate.getName())
                .party(candidate.getParty())
                .description(candidate.getDescription())
                .imageUrl(candidate.getImageUrl())
                .voteCount(candidate.getVoteCount())
                .build();
    }
}
