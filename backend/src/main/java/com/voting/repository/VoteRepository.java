package com.voting.repository;

import com.voting.entity.Vote;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface VoteRepository extends MongoRepository<Vote, String> {
    Boolean existsByUserId(String userId);
    Optional<Vote> findByUserId(String userId);
}
