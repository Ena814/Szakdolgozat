package hu.travelorganizer.user.service;

import hu.travelorganizer.user.dto.*;

import java.util.List;

public interface UserService {

//    UserResponseDTO saveUser(UserDTO user);
    UserRegistrationResponseDTO saveUser(UserRegisterDTO userRegisterDTO);


    List<UserResponseDTO> findAll();

    UserResponseDTO updateUser(UserUpdateDTO user, Long id);

    void deleteUser(Long id);

    UserResponseDTO getUserById(Long id);

    UserResponseDTO findUserByUsername(String username);
    public UserResponseDTO getCurrentUserResponseDTO();
}
