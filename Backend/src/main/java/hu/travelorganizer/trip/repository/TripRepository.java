package hu.travelorganizer.trip.repository;

import hu.travelorganizer.trip.model.Trip;
import hu.travelorganizer.user.model.User;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface TripRepository extends JpaRepository<Trip, Long> {
    Optional<Trip> findByUserAndCountryAndCityAndStartDateAndEndDate(User user,String country, String city, LocalDate startDate, LocalDate endDate);

    @EntityGraph(attributePaths = {"days", "days.programs"})
    List<Trip> findAllByUser(User user);

    Optional<Trip> findByIdAndUser(Long id, User user);

}

