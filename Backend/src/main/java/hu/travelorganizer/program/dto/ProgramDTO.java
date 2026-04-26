package hu.travelorganizer.program.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalTime;

@Builder
@AllArgsConstructor
@NoArgsConstructor
@Data
public class ProgramDTO {

    private Long id;
    private String title;
    private String location;
    private LocalTime startTime;
    private LocalTime endTime;
    private String note;
    private Long dayId;

}
