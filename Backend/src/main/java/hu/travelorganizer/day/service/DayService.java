package hu.travelorganizer.day.service;

import hu.travelorganizer.day.dto.DayDTO;

import java.util.List;

public interface DayService {
    DayDTO getDay(Long dayId);
    List<DayDTO> getDaysByTrip(Long tripId);

}
