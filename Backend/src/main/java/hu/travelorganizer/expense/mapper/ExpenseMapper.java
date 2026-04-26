package hu.travelorganizer.expense.mapper;

import hu.travelorganizer.expense.dto.ExpenseDTO;
import hu.travelorganizer.expense.model.Expense;
import hu.travelorganizer.program.repository.ProgramRepository;
import hu.travelorganizer.trip.model.Trip;
import hu.travelorganizer.program.model.Program;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class ExpenseMapper {

    private final ProgramRepository programRepository;

    public ExpenseDTO toExpenseDTO(Expense expense) {
        return ExpenseDTO.builder()
                .id(expense.getId())
                .tripId(expense.getTrip() != null ? expense.getTrip().getId() : null)
                .amount(expense.getAmount())
                .category(expense.getCategory())
                .note(expense.getNote())
                .programId(expense.getProgram() != null ? expense.getProgram().getId() : null)
                .build();
    }

    public Expense toExpense(ExpenseDTO dto, Trip trip, Long programId) {
        Program program = programId != null ? programRepository.findById(programId).orElse(null) : null;
        return Expense.builder()
                .id(dto.getId())
                .trip(trip)
                .amount(dto.getAmount())
                .category(dto.getCategory())
                .note(dto.getNote())
                .program(program)
                .build();
    }

    public void updateExpenseFields(Expense expense, ExpenseDTO dto) {
        expense.setAmount(dto.getAmount());
        expense.setCategory(dto.getCategory());
        expense.setNote(dto.getNote());
    }
}