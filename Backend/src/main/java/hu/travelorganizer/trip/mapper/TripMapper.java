package hu.travelorganizer.trip.mapper;


import hu.travelorganizer.day.mapper.DayMapper;
import hu.travelorganizer.trip.dto.TripDTO;
import hu.travelorganizer.trip.model.Trip;
import hu.travelorganizer.user.model.User;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.util.ArrayList;

@Component
@RequiredArgsConstructor
public class TripMapper {

    private final DayMapper dayMapper;

        public TripDTO toTripDTO(Trip trip) {
            return TripDTO.builder()
                    .id(trip.getId())
                    .country(trip.getCountry())
                    .city(trip.getCity())
                    .startDate(trip.getStartDate())
                    .endDate(trip.getEndDate())
                    .days(trip.getDays() != null
                            ? trip.getDays().stream().map(dayMapper::toDayDTO).toList()
                            : new ArrayList<>())
                    .build();
        }

    public Trip toTrip(User user, TripDTO tripDTO) {
        return Trip.builder()
                .id(tripDTO.getId())
                .user(user)
                .country(tripDTO.getCountry())
                .city(tripDTO.getCity())
                .startDate(tripDTO.getStartDate())
                .endDate(tripDTO.getEndDate())
                .build();
    }


    public void updateTripFields(Trip trip, TripDTO dto) {
        trip.setCountry(dto.getCountry());
        trip.setCity(dto.getCity());
        trip.setStartDate(dto.getStartDate());
        trip.setEndDate(dto.getEndDate());
        trip.setUpdatedAt(LocalDate.now());
    }
}
