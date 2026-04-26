package hu.travelorganizer.user.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@AllArgsConstructor
@Data
public class UserLoginResponseDTO {

    private boolean success;
    private String token;

}
