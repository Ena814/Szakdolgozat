package hu.travelorganizer.trip.service;

import hu.travelorganizer.day.model.DayEntity;
import hu.travelorganizer.global_exceptions.AlreadyExistsException;
import hu.travelorganizer.global_exceptions.NotFoundException;
import hu.travelorganizer.trip.dto.TripDTO;
import hu.travelorganizer.trip.mapper.TripMapper;
import hu.travelorganizer.trip.model.Trip;
import hu.travelorganizer.trip.repository.TripRepository;
import hu.travelorganizer.user.model.User;
import hu.travelorganizer.util.BaseUserService;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.*;
import java.util.stream.Collectors;

@Service
@AllArgsConstructor
public class TripServiceImpl implements TripService {

    private final TripRepository tripRepository;
    private final BaseUserService baseUserService;
    private final TripMapper tripMapper;

    @Override
    @Transactional
    public TripDTO createTrip(TripDTO tripDTO) {

        User user = baseUserService.getCurrentUser();

        checkTripAlreadyExists(user, tripDTO);

        Trip trip = tripMapper.toTrip(user, tripDTO);

        List<DayEntity> days = new ArrayList<>();
        LocalDate date = trip.getStartDate();
        while (!date.isAfter(trip.getEndDate())) {
            DayEntity day = DayEntity.builder()
                    .trip(trip)
                    .date(date)
                    .build();
            days.add(day);
            date = date.plusDays(1);
        }
        trip.setDays(days);

        Trip savedTrip = tripRepository.save(trip);

        return tripMapper.toTripDTO(savedTrip);
    }

    @Override
    @Transactional(readOnly = true)
    public List<TripDTO> findAll() {

        User user = baseUserService.getCurrentUser();
        return tripRepository.findAllByUser(user).stream().map(tripMapper::toTripDTO).toList();

    }

    @Override
    @Transactional(readOnly = true)
    public TripDTO findTripById(Long id) {
        User user = baseUserService.getCurrentUser();

        Trip trip = tripRepository.findByIdAndUser(id, user).orElseThrow(() -> new NotFoundException("Trip", "Trip not found"));
        return tripMapper.toTripDTO(trip);

    }

    @Override
    @Transactional
    public TripDTO updateTrip(Long id, TripDTO tripDTO) {

        User user = baseUserService.getCurrentUser();

        Trip trip = tripRepository
                .findByIdAndUser(id, user)
                .orElseThrow(() -> new NotFoundException("Trip", "Trip not found"));

        Optional<Trip> existingTrip = tripRepository
                .findByUserAndCountryAndCityAndStartDateAndEndDate(
                        user,
                        tripDTO.getCountry(),
                        tripDTO.getCity(),
                        tripDTO.getStartDate(),
                        tripDTO.getEndDate()
                );

        if (existingTrip.isPresent() && !existingTrip.get().getId().equals(id)) {
            throw new AlreadyExistsException("Trip", "trip", "Trip already exists");
        }

        LocalDate oldStartDate = trip.getStartDate();
        LocalDate oldEndDate = trip.getEndDate();

        tripMapper.updateTripFields(trip, tripDTO);

        if (!oldStartDate.equals(tripDTO.getStartDate()) || !oldEndDate.equals(tripDTO.getEndDate())) {
            LocalDate newStart = tripDTO.getStartDate();
            LocalDate newEnd = tripDTO.getEndDate();

            trip.getDays().removeIf(day -> day.getDate().isBefore(newStart) || day.getDate().isAfter(newEnd));

            Set<LocalDate> existingDates = trip.getDays().stream()
                    .map(DayEntity::getDate)
                    .collect(Collectors.toSet());

            LocalDate current = newStart;
            while (!current.isAfter(newEnd)) {
                if (!existingDates.contains(current)) {
                    DayEntity day = DayEntity.builder()
                            .date(current)
                            .trip(trip)
                            .build();
                    trip.getDays().add(day);
                }
                current = current.plusDays(1);
            }
        }


        return tripMapper.toTripDTO(trip);
    }

    @Override
    @Transactional
    public void deleteTrip(Long id) {
        tripRepository.findByIdAndUser(id, baseUserService.getCurrentUser()).ifPresentOrElse(tripRepository::delete, () -> {throw new NotFoundException("Trip", "Trip not found");});
    }

    private void checkTripAlreadyExists(User user, TripDTO tripDTO) {
        if (tripRepository.findByUserAndCountryAndCityAndStartDateAndEndDate(
                user, tripDTO.getCountry(), tripDTO.getCity(), tripDTO.getStartDate(), tripDTO.getEndDate()).isPresent()) {
            throw new AlreadyExistsException("trip", "location+startDate+endDate", "Trip already exists for this user with these dates");
        }
    }
}