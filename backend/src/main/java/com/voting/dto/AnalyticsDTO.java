package com.voting.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AnalyticsDTO {
    private Long totalVotes;
    private Long totalCandidates;
    private Long totalVoters;
    private Long votersWhoVoted;
    private Double turnoutPercentage;
    private List<CandidateDTO> leaderboard;
    private List<PartyStats> partyStats;

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class PartyStats {
        private String party;
        private Long totalVotes;
        private Long candidateCount;
    }
}
