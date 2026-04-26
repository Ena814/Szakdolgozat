package hu.travelorganizer.program.mapper;

import hu.travelorganizer.day.model.DayEntity;
import hu.travelorganizer.day.repository.DayRepository;
import hu.travelorganizer.global_exceptions.NotFoundException;
import hu.travelorganizer.program.dto.ProgramDTO;
import hu.travelorganizer.program.model.Program;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class ProgramMapper {

    private final DayRepository dayRepository;

    public ProgramDTO toProgramDTO(Program program) {
        return ProgramDTO.builder()
                .id(program.getId())
                .title(program.getTitle())
                .location(program.getLocation())
                .startTime(program.getStartTime())
                .endTime(program.getEndTime())
                .note(program.getNote())
                .dayId(program.getDay().getId())
                .build();
    }

    public Program toProgramEntity(ProgramDTO programDTO) {
        DayEntity day  = dayRepository.findById(programDTO.getDayId()).orElseThrow(() -> new NotFoundException("Day", "Day not found"));

        return Program.builder()
                .id(programDTO.getId())
                .day(day)
                .title(programDTO.getTitle())
                .location(programDTO.getLocation())
                .startTime(programDTO.getStartTime())
                .endTime(programDTO.getEndTime())
                .note(programDTO.getNote())
                .build();
    }

    public void updateProgramFields(Program program, ProgramDTO programDTO, DayEntity day) {
        program.setTitle(programDTO.getTitle());
        program.setLocation(programDTO.getLocation());
        program.setStartTime(programDTO.getStartTime());
        program.setEndTime(programDTO.getEndTime());
        program.setNote(programDTO.getNote());
        if (!program.getDay().getId().equals(day.getId())) {
            program.setDay(day);
        }
    }
}
