package hu.travelorganizer.day.dto;


import hu.travelorganizer.program.dto.ProgramDTO;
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
public class DayDTO {
    private Long id;
    private LocalDate date;
    private Long tripId;
    private List<ProgramDTO> programs;


}
