package hu.travelorganizer.user.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;


@AllArgsConstructor
@NoArgsConstructor
@Builder
@Getter
public class UserResponseDTO {
    private Long id;
    private String username;
    private String email;
}


