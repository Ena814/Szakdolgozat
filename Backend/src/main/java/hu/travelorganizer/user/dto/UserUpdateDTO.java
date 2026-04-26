package hu.travelorganizer.user.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

@AllArgsConstructor
@Getter
@Setter
public class UserUpdateDTO {
    private String username;
    private String password;
    private String validatePassword;

}
