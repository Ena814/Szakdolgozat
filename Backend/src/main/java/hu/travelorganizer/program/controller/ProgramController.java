package hu.travelorganizer.program.controller;

import hu.travelorganizer.program.dto.ProgramDTO;
import hu.travelorganizer.program.service.ProgramService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/trips/{tripId}/days/{dayId}/programs")
public class ProgramController {

    private final ProgramService programService;

    @PostMapping
    public ResponseEntity<ProgramDTO> createProgram(@PathVariable Long dayId, @RequestBody ProgramDTO programDTO) {
        programDTO.setDayId(dayId);
        ProgramDTO created = programService.createProgram(programDTO);
        return ResponseEntity.ok(created);
    }

    @GetMapping
    public ResponseEntity<List<ProgramDTO>> getProgramsByDay(@PathVariable Long dayId) {
        List<ProgramDTO> programs = programService.getAllProgramsByDay(dayId);
        return ResponseEntity.ok(programs);
    }

    @GetMapping("/{programId}")
    public ResponseEntity<ProgramDTO> getProgram(@PathVariable Long programId) {
        ProgramDTO program = programService.getProgramById(programId);
        return ResponseEntity.ok(program);
    }

    @PutMapping("/{programId}")
    public ResponseEntity<ProgramDTO> updateProgram(@PathVariable Long programId,
                                                    @PathVariable Long dayId,
                                                    @RequestBody ProgramDTO programDTO) {
        programDTO.setDayId(dayId);
        ProgramDTO updated = programService.updateProgram(programId, programDTO);
        return ResponseEntity.ok(updated);
    }

    @DeleteMapping("/{programId}")
    public ResponseEntity<Void> deleteProgram(@PathVariable Long programId) {
        programService.deleteProgram(programId);
        return ResponseEntity.noContent().build();
    }
}