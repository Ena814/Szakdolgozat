package hu.travelorganizer.user.controller;

import hu.travelorganizer.user.dto.*;
import hu.travelorganizer.user.repository.UserRepository;
import hu.travelorganizer.user.service.UserService;
import hu.travelorganizer.util.BaseUserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/users")
//@RequestMapping("/api/test/users")

public class UserControllerImpl {
    private final UserService userService;

//    @Override
//    @PostMapping
//    public ResponseEntity<UserResponseDTO> createUser(@RequestBody @Valid UserDTO userDTO) {
//        UserResponseDTO savedUser = userService.saveUser(userDTO);
//        return ResponseEntity.status(HttpStatus.CREATED).body(savedUser);
//    }
//    @Override
//    @PostMapping
//    public ResponseEntity<UserRegistrationResponseDTO> createUser(@RequestBody @Valid UserRegisterDTO userRegisterDTO) {
//        UserRegistrationResponseDTO savedUser = userService.saveUser(userRegisterDTO);
//        return ResponseEntity.status(HttpStatus.CREATED).body(savedUser);
//    }

    @GetMapping
    public ResponseEntity<List<UserResponseDTO>>findAllUsers() {

        List<UserResponseDTO> users = userService.findAll();
        return ResponseEntity.ok(users);


    }

    @GetMapping("/me")
    public ResponseEntity<UserResponseDTO> getCurrentUser() {
        return ResponseEntity.ok(userService.getCurrentUserResponseDTO());
    }
    @PutMapping("/{id}")
    public ResponseEntity<UserResponseDTO> updateUser(@PathVariable Long id, @RequestBody @Valid UserUpdateDTO userUpdateDTO) {
        UserResponseDTO updatedUser = userService.updateUser(userUpdateDTO, id);
        return ResponseEntity.ok(updatedUser);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<UserResponseDTO> deleteUser(@PathVariable Long id) {
        userService.deleteUser(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/{id}")
    public ResponseEntity<UserResponseDTO> getUser(@PathVariable Long id) {
        return ResponseEntity.ok(userService.getUserById(id));
    }





}

