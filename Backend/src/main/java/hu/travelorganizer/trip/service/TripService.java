package hu.travelorganizer.trip.service;

import hu.travelorganizer.security.service.UserDetailsImpl;
import hu.travelorganizer.trip.dto.TripDTO;
import hu.travelorganizer.user.model.User;
import org.springframework.security.core.annotation.AuthenticationPrincipal;

import java.util.List;

public interface TripService {

    TripDTO createTrip(TripDTO tripDTO);
    List<TripDTO> findAll();
    TripDTO findTripById(Long id);
    TripDTO updateTrip(Long id, TripDTO tripDTO);
    void deleteTrip(Long id);
}
