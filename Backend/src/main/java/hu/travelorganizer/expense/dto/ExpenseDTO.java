package hu.travelorganizer.expense.dto;

import hu.travelorganizer.expense.model.Category;
import hu.travelorganizer.program.model.Program;
import lombok.*;

import java.math.BigDecimal;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ExpenseDTO {

    private Long id;
    private Long tripId;
    private BigDecimal amount;
    private Category category;
    private String note;
    private Long programId;
}
