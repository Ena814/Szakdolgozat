package hu.travelorganizer.program.repository;

import hu.travelorganizer.program.model.Program;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ProgramRepository extends JpaRepository<Program, Long> {

    List<Program> findAllByDay_Id(Long dayId);

    Optional<Program> findById(Long id);
}