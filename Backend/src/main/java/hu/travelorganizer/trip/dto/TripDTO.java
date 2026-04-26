package hu.travelorganizer.trip.dto;

import hu.travelorganizer.day.dto.DayDTO;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.util.List;


@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class TripDTO {
    private Long id;
    @NotBlank(message = "Location is required")
    private String country;
    private String city;
    @NotNull
    private LocalDate startDate;
    @NotNull
    private LocalDate endDate;

    private List<DayDTO> days;
}


