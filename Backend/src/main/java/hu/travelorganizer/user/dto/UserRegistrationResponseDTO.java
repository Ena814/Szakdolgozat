package hu.travelorganizer.user.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class UserRegistrationResponseDTO {

    private String email;
    private String username;
}
