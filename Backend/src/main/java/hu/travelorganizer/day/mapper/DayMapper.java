package hu.travelorganizer.day.mapper;

import hu.travelorganizer.day.dto.DayDTO;
import hu.travelorganizer.day.model.DayEntity;
import hu.travelorganizer.program.mapper.ProgramMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

import java.util.ArrayList;


@Component
@RequiredArgsConstructor
public class DayMapper {

    private final ProgramMapper programMapper;

    public DayDTO toDayDTO(DayEntity day) {
        return DayDTO.builder()
                .id(day.getId())
                .date(day.getDate())
                .tripId(day.getTrip().getId())
                .programs(day.getPrograms() != null
                ? day.getPrograms().stream()
                .map(p -> programMapper.toProgramDTO(p))
                .toList()
                : new ArrayList<>())
                .build();
    }
}