package hu.travelorganizer.expense.model;

import com.fasterxml.jackson.annotation.JsonBackReference;
import hu.travelorganizer.program.model.Program;
import hu.travelorganizer.trip.model.Trip;
import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@EqualsAndHashCode(onlyExplicitlyIncluded = true)
public class Expense {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @EqualsAndHashCode.Include
    private Long id;

    @ManyToOne
    @JoinColumn(name = "trip_id", nullable = false)
    @JsonBackReference
    private Trip trip;


    @Column(nullable = false)
    private BigDecimal amount;

    @Column(nullable = false)
    @Enumerated(EnumType.STRING)
    private Category category;

    private String note;

    @ManyToOne
    @JoinColumn(name = "program_id")
    @JsonBackReference
    private Program program;
}
