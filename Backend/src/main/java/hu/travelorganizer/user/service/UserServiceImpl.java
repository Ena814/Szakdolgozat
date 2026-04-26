package hu.travelorganizer.user.service;


import hu.travelorganizer.global_exceptions.AlreadyExistsException;
import hu.travelorganizer.global_exceptions.NotFoundException;
import hu.travelorganizer.global_exceptions.ValidationErrorException;
import hu.travelorganizer.user.dto.*;
import hu.travelorganizer.user.mapper.UserMapper;
import hu.travelorganizer.user.model.User;
import hu.travelorganizer.user.repository.UserRepository;
import hu.travelorganizer.util.BaseUserService;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Map;
import java.util.Optional;

@Service
@AllArgsConstructor
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;

    private final UserMapper userMapper;
    private final BaseUserService baseUserService;


    @Override
    @Transactional
    public UserRegistrationResponseDTO saveUser(UserRegisterDTO userRegisterDTO) {
        validatePassword(userRegisterDTO.getPassword(), userRegisterDTO.getConfirmPassword());
        checkIfAlreadyExists(userRegisterDTO);

        User savedUser = userRepository.save(userMapper.toUserEntity(userRegisterDTO));
        return userMapper.toUserRegistrationResponseDTO(savedUser);

    }

    @Override
    public List<UserResponseDTO> findAll() {
        return userRepository.findAll()
                .stream()
                .map(userMapper::toUserDTO)
                .toList();

    }

    @Override
    @Transactional
    public UserResponseDTO updateUser(UserUpdateDTO userUpdateDTO, Long id) {

        User userToUpdate = findUserEntityById(id);



        Optional<User> userByUsername = userRepository.findByUsername(userUpdateDTO.getUsername());
        if (userByUsername.isPresent() && !userByUsername.get().getId().equals(userToUpdate.getId())) {
            throw new AlreadyExistsException("user", "username", "User with this username already exists");
        }

        validatePassword(userUpdateDTO.getPassword(), userUpdateDTO.getValidatePassword());

        userMapper.updateUserEntity(userToUpdate, userUpdateDTO);

        userRepository.save(userToUpdate);

        return userMapper.toUserDTO(userToUpdate);

    }

    @Override
    @Transactional
    public void deleteUser(Long id) {
        User userToDelete = findUserEntityById(id);


        userRepository.delete(userToDelete);

    }



    public User findUserEntityById(Long id) {
        return userRepository.findById(id).orElseThrow(() -> new NotFoundException("User", "User not found"));
    }

    @Override
    public UserResponseDTO getUserById(Long id) {
        User user = findUserEntityById(id);
        return userMapper.toUserDTO(user);
    }

    @Override
    public UserResponseDTO findUserByUsername(String username) {
        User user = userRepository.findByUsername(username).orElseThrow(() -> new NotFoundException("User", "User not found"));

        return userMapper.toUserDTO(user);
    }


    private void checkIfAlreadyExists(UserRegisterDTO user) {

        if (userRepository.findByEmail(user.getEmail()).isPresent()) {
            throw new AlreadyExistsException("user", "email", "User with this email already exists");
        }

        if (userRepository.findByUsername(user.getUsername()).isPresent()) {
            throw new AlreadyExistsException("user", "username", "User with this username already exists");
        }

    }

    private void validatePassword(String password, String confirmPassword) {
            if(!password.equals(confirmPassword)) {
                throw  new ValidationErrorException(Map.of("confirmPassword", "Passwords do not match"));

        }
    }


    public UserResponseDTO getCurrentUserResponseDTO() {
        return userMapper.toUserDTO(baseUserService.getCurrentUser());

    }


}
