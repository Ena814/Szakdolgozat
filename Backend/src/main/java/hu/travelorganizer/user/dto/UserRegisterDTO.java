package hu.travelorganizer.user.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

@Data
@AllArgsConstructor
public class UserRegisterDTO {

    @Email(message = "Needs to be a valid email")
    @NotBlank(message = "Email is required")
    private String email;
    @Size(min = 5, max = 50, message = "Please use 5 to 50 characters")
    private String username;
    @NotBlank(message = "Password field is required")
    @Size(min = 8, max = 30, message = "Please use 8 to 30 characters")
    private String password;
    @NotBlank(message = "Confirm password field is required")
    @Size(min = 8, max = 30, message = "Please use 8 to 30 characters")
    private String confirmPassword;




}
