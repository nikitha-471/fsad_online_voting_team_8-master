package com.voting.config;

import com.voting.entity.Candidate;
import com.voting.entity.Role;
import com.voting.entity.User;
import com.voting.repository.CandidateRepository;
import com.voting.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.Optional;

@Component
public class DataSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final CandidateRepository candidateRepository;
    private final PasswordEncoder passwordEncoder;

    public DataSeeder(UserRepository userRepository,
                      CandidateRepository candidateRepository,
                      PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.candidateRepository = candidateRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        // Seed or update users
        seedOrUpdateUser("Admin", "admin@gmail.com", "admin123", Role.ADMIN);
        seedOrUpdateUser("User One", "user1@gmail.com", "password123", Role.VOTER);
        seedOrUpdateUser("User Two", "user2@gmail.com", "password123", Role.VOTER);

        // Seed candidates only if none exist
        if (candidateRepository.count() == 0) {
            candidateRepository.save(Candidate.builder()
                    .name("Rahul Sharma")
                    .party("Party A")
                    .description("Experienced leader with 15 years in public service. Advocates for education reform and digital infrastructure development across rural and urban areas.")
                    .voteCount(0)
                    .build());

            candidateRepository.save(Candidate.builder()
                    .name("Priya Singh")
                    .party("Party B")
                    .description("Young and dynamic leader focused on women empowerment, healthcare accessibility, and sustainable environmental policies for future generations.")
                    .voteCount(0)
                    .build());

            candidateRepository.save(Candidate.builder()
                    .name("Amit Verma")
                    .party("Party C")
                    .description("Business leader turned politician. Champions economic growth, job creation, startup ecosystem support, and transparent governance practices.")
                    .voteCount(0)
                    .build());

            System.out.println("✅ Candidates seeded: Rahul Sharma, Priya Singh, Amit Verma");
        }
    }

    private void seedOrUpdateUser(String name, String email, String rawPassword, Role role) {
        Optional<User> existing = userRepository.findByEmail(email);
        if (existing.isPresent()) {
            User user = existing.get();
            user.setPassword(passwordEncoder.encode(rawPassword));
            user.setRole(role);
            userRepository.save(user);
            System.out.println("🔄 Updated user: " + email);
        } else {
            userRepository.save(User.builder()
                    .name(name)
                    .email(email)
                    .password(passwordEncoder.encode(rawPassword))
                    .role(role)
                    .hasVoted(false)
                    .build());
            System.out.println("✅ Created user: " + email);
        }
    }
}
