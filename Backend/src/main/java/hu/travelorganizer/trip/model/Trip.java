package hu.travelorganizer.trip.model;

import com.fasterxml.jackson.annotation.JsonManagedReference;
import hu.travelorganizer.day.model.DayEntity;
import hu.travelorganizer.expense.model.Expense;
import hu.travelorganizer.user.model.User;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;
import java.util.List;
import java.util.Set;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@EqualsAndHashCode(onlyExplicitlyIncluded = true)
public class Trip {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @EqualsAndHashCode.Include
    private Long id;

    @ManyToOne(optional = false)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;
    @Column(nullable = false)
    private String country;
    private String city;
    @Column(nullable = false)
    private LocalDate startDate;
    @Column(nullable = false)
    private LocalDate endDate;

    @Column(updatable = false)
    private LocalDate createdAt;

    private LocalDate updatedAt;

    @OneToMany(mappedBy = "trip", cascade = CascadeType.ALL,  orphanRemoval = true)
    @JsonManagedReference
    private List<DayEntity> days;

    @OneToMany(mappedBy = "trip", cascade = CascadeType.ALL, orphanRemoval = true)
    @JsonManagedReference
    private List<Expense> expenses;

    @PrePersist
    protected void onCreate() {
        this.createdAt = LocalDate.now();
        this.updatedAt = LocalDate.now();
    }

    @PreUpdate
    protected void onUpdate() {
        this.updatedAt = LocalDate.now();
    }





}
