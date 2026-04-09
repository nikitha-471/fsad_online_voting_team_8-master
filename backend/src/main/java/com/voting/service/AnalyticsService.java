package com.voting.service;

import com.voting.dto.AnalyticsDTO;
import com.voting.dto.CandidateDTO;
import com.voting.entity.Role;
import com.voting.repository.CandidateRepository;
import com.voting.repository.UserRepository;
import com.voting.repository.VoteRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class AnalyticsService {

    private final CandidateRepository candidateRepository;
    private final UserRepository userRepository;
    private final VoteRepository voteRepository;
    private final CandidateService candidateService;

    public AnalyticsService(CandidateRepository candidateRepository,
                            UserRepository userRepository,
                            VoteRepository voteRepository,
                            CandidateService candidateService) {
        this.candidateRepository = candidateRepository;
        this.userRepository = userRepository;
        this.voteRepository = voteRepository;
        this.candidateService = candidateService;
    }

    public AnalyticsDTO getAnalyticsSummary() {
        Long totalVotes = voteRepository.count();
        Long totalCandidates = candidateRepository.count();
        Long totalVoters = userRepository.countByRole(Role.VOTER);
        Long votersWhoVoted = userRepository.countByHasVotedTrue();
        Double turnout = totalVoters > 0
                ? (votersWhoVoted * 100.0 / totalVoters)
                : 0.0;

        List<CandidateDTO> leaderboard = candidateService.getLeaderboard(10);

        // Compute party stats in-memory (MongoDB doesn't do GROUP BY like SQL)
        List<AnalyticsDTO.PartyStats> partyStats = candidateRepository.findAll()
                .stream()
                .collect(Collectors.groupingBy(
                        c -> c.getParty() != null ? c.getParty() : "Independent"))
                .entrySet().stream()
                .map(entry -> AnalyticsDTO.PartyStats.builder()
                        .party(entry.getKey())
                        .totalVotes(entry.getValue().stream()
                                .mapToLong(c -> c.getVoteCount() != null ? c.getVoteCount() : 0)
                                .sum())
                        .candidateCount((long) entry.getValue().size())
                        .build())
                .toList();

        return AnalyticsDTO.builder()
                .totalVotes(totalVotes)
                .totalCandidates(totalCandidates)
                .totalVoters(totalVoters)
                .votersWhoVoted(votersWhoVoted)
                .turnoutPercentage(Math.round(turnout * 100.0) / 100.0)
                .leaderboard(leaderboard)
                .partyStats(partyStats)
                .build();
    }
}
