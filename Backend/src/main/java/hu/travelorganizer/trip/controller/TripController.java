package hu.travelorganizer.trip.controller;

import hu.travelorganizer.security.service.UserDetailsImpl;
import hu.travelorganizer.trip.dto.TripDTO;
import hu.travelorganizer.trip.service.TripService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.web.bind.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/trips")
//@RequestMapping("/api/test/trips")
public class TripController {

    private final TripService tripService;


    @GetMapping
    public ResponseEntity<List<TripDTO>> findAllTrips() {
        List<TripDTO> trips = tripService.findAll();
        return ResponseEntity.ok(trips);
    }

    @PostMapping
    public ResponseEntity<TripDTO> createTrip(@Valid @RequestBody TripDTO tripDTO,
                                              @AuthenticationPrincipal UserDetailsImpl currentUser) {
        TripDTO createdTrip = tripService.createTrip(tripDTO);
        return ResponseEntity.ok(createdTrip);
    }

    @GetMapping("/{tripId}")
    public ResponseEntity<TripDTO> findTripById(@PathVariable Long tripId) {
        TripDTO trip = tripService.findTripById(tripId);
        return ResponseEntity.ok(trip);
    }

    @PutMapping("/{tripId}")
    public ResponseEntity<TripDTO> updateTrip(@PathVariable Long tripId, @Valid @RequestBody TripDTO tripDTO) {
        TripDTO updatedTrip = tripService.updateTrip(tripId, tripDTO);
        return ResponseEntity.ok(updatedTrip);
    }

    @DeleteMapping("/{tripId}")
    public ResponseEntity<Void> deleteTrip(@PathVariable Long tripId) {
        tripService.deleteTrip(tripId);
        return ResponseEntity.noContent().build();
    }



}

