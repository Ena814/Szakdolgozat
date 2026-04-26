package hu.travelorganizer.expense.service;

import hu.travelorganizer.expense.dto.ExpenseDTO;
import hu.travelorganizer.trip.model.Trip;

import java.util.List;

public interface ExpenseService {

    ExpenseDTO createExpense(ExpenseDTO dto);

    List<ExpenseDTO> findAll();

    List<ExpenseDTO> findByTrip(Long tripId);

    ExpenseDTO findById(Long id);

    ExpenseDTO updateExpense(Long id, ExpenseDTO dto);

    void deleteExpense(Long id);


}