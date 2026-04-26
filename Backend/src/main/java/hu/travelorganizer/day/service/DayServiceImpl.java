package hu.travelorganizer.day.service;

import hu.travelorganizer.day.dto.DayDTO;
import hu.travelorganizer.day.mapper.DayMapper;
import hu.travelorganizer.day.repository.DayRepository;
import hu.travelorganizer.global_exceptions.NotFoundException;
import hu.travelorganizer.trip.model.Trip;
import hu.travelorganizer.trip.repository.TripRepository;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Component;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@AllArgsConstructor
public class DayServiceImpl implements DayService {

    private final DayRepository dayRepository;
    private final DayMapper dayMapper;
    private final TripRepository tripRepository;
    @Override
    public DayDTO getDay(Long dayId) {
        return dayRepository.findById(dayId).map(dayMapper::toDayDTO).orElseThrow(() -> new NotFoundException("Day", "Day not found"));
    }

    @Override
    public List<DayDTO> getDaysByTrip(Long tripId) {

        tripRepository.findById(tripId)
                .orElseThrow(() -> new NotFoundException("Trip", "Trip not found"));

        return dayRepository.findAllByTripId(tripId)
                .stream()
                .map(dayMapper::toDayDTO)
                .toList();
    }
}
