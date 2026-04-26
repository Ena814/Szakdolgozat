package hu.travelorganizer.expense.repository;

import hu.travelorganizer.expense.model.Expense;
import hu.travelorganizer.user.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ExpenseRepository extends JpaRepository<Expense, Long> {
    List<Expense> findAllByTrip_User(User user);

    List<Expense> findAllByTrip_UserAndTrip_Id(User user, Long tripId);


}
