package com.voting.repository;

import com.voting.entity.Candidate;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CandidateRepository extends MongoRepository<Candidate, String> {

    Page<Candidate> findByNameContainingIgnoreCaseOrPartyContainingIgnoreCase(
            String name, String party, Pageable pageable);

    List<Candidate> findAllByOrderByVoteCountDesc();

    List<Candidate> findTop10ByOrderByVoteCountDesc();
}
