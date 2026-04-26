package hu.travelorganizer.day.repository;

import hu.travelorganizer.day.model.DayEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface DayRepository extends JpaRepository<DayEntity, Long> {
    List<DayEntity> findAllByTripId(Long id);
}