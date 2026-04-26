package hu.travelorganizer.expense.service;

import hu.travelorganizer.expense.dto.ExpenseDTO;
import hu.travelorganizer.expense.mapper.ExpenseMapper;
import hu.travelorganizer.expense.model.Expense;
import hu.travelorganizer.expense.repository.ExpenseRepository;
import hu.travelorganizer.global_exceptions.NotFoundException;
import hu.travelorganizer.program.model.Program;
import hu.travelorganizer.program.repository.ProgramRepository;
import hu.travelorganizer.trip.model.Trip;
import hu.travelorganizer.trip.repository.TripRepository;
import hu.travelorganizer.user.model.User;
import hu.travelorganizer.util.BaseUserService;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@AllArgsConstructor
public class ExpenseServiceImpl implements ExpenseService {

    private final ExpenseRepository expenseRepository;
    private final TripRepository tripRepository;
    private final ProgramRepository programRepository;
    private final BaseUserService baseUserService;
    private final ExpenseMapper mapper;

    @Override
    @Transactional
    public ExpenseDTO createExpense(ExpenseDTO dto) {
        User user = baseUserService.getCurrentUser();

        Trip trip = tripRepository.findByIdAndUser(dto.getTripId(), user)
                .orElseThrow(() -> new NotFoundException("Trip", "Trip not found"));

        Program program = null;
        if (dto.getProgramId() != null) {
            program = programRepository.findById(dto.getProgramId())
                    .orElse(null);
        }

        Expense expense = mapper.toExpense(dto, trip, dto.getProgramId());
        return mapper.toExpenseDTO(expenseRepository.save(expense));
    }


    @Override
    @Transactional(readOnly = true)
    public ExpenseDTO findById(Long id) {
        User user = baseUserService.getCurrentUser();
        Expense expense = expenseRepository.findById(id)
                .filter(e -> e.getTrip().getUser().equals(user))
                .orElseThrow(() -> new NotFoundException("Expense", "Expense not found"));
        return mapper.toExpenseDTO(expense);
    }


    @Override
    @Transactional
    public ExpenseDTO updateExpense(Long id, ExpenseDTO dto) {
        User user = baseUserService.getCurrentUser();

        Expense expense = expenseRepository.findById(id)
                .filter(e -> e.getTrip().getUser().equals(user))
                .orElseThrow(() -> new NotFoundException("Expense", "Expense not found"));

        mapper.updateExpenseFields(expense, dto);

        if (dto.getProgramId() != null) {
            Program program = programRepository.findById(dto.getProgramId())
                    .orElse(null);
            expense.setProgram(program);
        } else {
            expense.setProgram(null);
        }

        return mapper.toExpenseDTO(expenseRepository.save(expense));
    }

    @Override
    @Transactional
    public void deleteExpense(Long id) {
        User user = baseUserService.getCurrentUser();
        Expense expense = expenseRepository.findById(id)
                .filter(e -> e.getTrip().getUser().equals(user))
                .orElseThrow(() -> new NotFoundException("Expense", "Expense not found"));
        expenseRepository.delete(expense);
    }

    @Override
    public List<ExpenseDTO> findAll() {
        User user = baseUserService.getCurrentUser();
        return expenseRepository.findAllByTrip_User(user)
                .stream().map(mapper::toExpenseDTO).toList();

    }

    @Override
    public List<ExpenseDTO> findByTrip(Long tripId) {
        User user = baseUserService.getCurrentUser();

        return expenseRepository.findAllByTrip_UserAndTrip_Id(user, tripId).stream().map(mapper::toExpenseDTO).toList();
    }
}