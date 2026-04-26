package hu.travelorganizer.program.service;


import hu.travelorganizer.day.model.DayEntity;
import hu.travelorganizer.day.repository.DayRepository;
import hu.travelorganizer.global_exceptions.AlreadyExistsException;
import hu.travelorganizer.global_exceptions.NotFoundException;
import hu.travelorganizer.program.dto.ProgramDTO;
import hu.travelorganizer.program.mapper.ProgramMapper;
import hu.travelorganizer.program.model.Program;
import hu.travelorganizer.program.repository.ProgramRepository;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ProgramService {

    private final ProgramRepository programRepository;
    private final DayRepository dayRepository;
    private final ProgramMapper programMapper;

    public ProgramDTO createProgram(ProgramDTO programDTO) {
        checkDayAlreadyExists(programDTO);
        Program program = programMapper.toProgramEntity(programDTO);
        programRepository.save(program);
        return programMapper.toProgramDTO(program);
    }

    public List<ProgramDTO> getAllProgramsByDay(Long dayId) {
        DayEntity day = findDay(dayId);
        return programRepository.findAllByDay_Id(dayId)
                .stream()
                .map(programMapper::toProgramDTO)
                .toList();
    }

    public ProgramDTO getProgramById(Long programId) {
        Program program = programRepository.findById(programId).orElseThrow(() -> new NotFoundException("Program", "Program not found"));
        return programMapper.toProgramDTO(program);
    }

    public ProgramDTO updateProgram(Long id, ProgramDTO programDTO) {

        Program program = programRepository.findById(id)
                .orElseThrow(() -> new NotFoundException("Program", "Program not found"));


        DayEntity day = findDay(programDTO.getDayId());


        boolean exists = day.getPrograms().stream()
                .anyMatch(p -> !p.getId().equals(id) &&
                        p.getTitle().equalsIgnoreCase(programDTO.getTitle()) &&
                        p.getStartTime().equals(programDTO.getStartTime()) &&
                        p.getEndTime().equals(programDTO.getEndTime()));
        if (exists) {
            throw new AlreadyExistsException("program", "title+time", "Program already exists for this day");
        }

        programMapper.updateProgramFields(program, programDTO, day);


        programRepository.save(program);


        return programMapper.toProgramDTO(program);
    }



    public void deleteProgram(Long id) {
        Program program = programRepository.findById(id)
                .orElseThrow(() -> new NotFoundException("Program", "Program not found"));

        programRepository.delete(program);
    }


    private void checkDayAlreadyExists(ProgramDTO programDTO) {
        DayEntity day = findDay(programDTO.getDayId());

        boolean exists = day.getPrograms().stream().anyMatch(p ->
                p.getTitle().equalsIgnoreCase(programDTO.getTitle()) &&
                        p.getStartTime().equals(programDTO.getStartTime()) &&
                        p.getEndTime().equals(programDTO.getEndTime())
        );
        if (exists) {
            throw new AlreadyExistsException("program", "title+time", "Program with same title and time already exists for this day");
        }
    }

    private DayEntity findDay(Long dayId) {
        return dayRepository.findById(dayId)
                .orElseThrow(() -> new NotFoundException("Day", "Day not found"));
    }



}
