package hu.travelorganizer.user.mapper;


import hu.travelorganizer.user.dto.*;
import hu.travelorganizer.user.model.User;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class UserMapper {
    private final PasswordEncoder passwordEncoder;

    public UserResponseDTO toUserDTO(User user) {
        return UserResponseDTO.builder()
                .id(user.getId())
                .username(user.getUsername())
                .email(user.getEmail())
                .build();
    }

//    public User toUserEntity(UserDTO dto) {
//        return User.builder()
//                .username(dto.getUsername())
//                .email(dto.getEmail())
//                //.password(dto.getPassword())
//                .password(bCryptPasswordEncoder.encode(dto.getPassword()))
//                .build();
//    }
    public User toUserEntity(UserRegisterDTO dto) {
        return User.builder()
                .username(dto.getUsername())
                .email(dto.getEmail())
                //.password(dto.getPassword())
                .password(passwordEncoder.encode(dto.getPassword()))
                .build();
    }

    public UserRegistrationResponseDTO toUserRegistrationResponseDTO(User user) {
        return UserRegistrationResponseDTO.builder()
                .email(user.getEmail())
                .username(user.getUsername())
                .build();
    }






    public  void updateUserEntity(User user, UserUpdateDTO dto) {
        user.setUsername(dto.getUsername());
        if (dto.getPassword() != null && !dto.getPassword().isBlank()) {
            user.setPassword(passwordEncoder.encode(dto.getPassword()));
            //user.setPassword(dto.getPassword());
        }
    }





}
