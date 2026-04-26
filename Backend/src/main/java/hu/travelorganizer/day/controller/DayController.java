package hu.travelorganizer.day.controller;


import hu.travelorganizer.day.dto.DayDTO;
import hu.travelorganizer.day.service.DayService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/trips/{tripId}/days")
public class DayController {
    private final DayService dayService;

    @GetMapping
    public ResponseEntity<List<DayDTO>> getDays(@PathVariable Long tripId) {
        List<DayDTO> days =  dayService.getDaysByTrip(tripId);
        return ResponseEntity.ok(days);

    }

    @GetMapping("/{dayId}")
    public ResponseEntity<DayDTO> getDay(@PathVariable Long tripId, @PathVariable Long dayId) {
        DayDTO day = dayService.getDay(dayId);
        return ResponseEntity.ok(day);
    }


}
