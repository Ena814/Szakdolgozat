package hu.travelorganizer.security.controller;

import hu.travelorganizer.security.jwt.JwtUtils;
import hu.travelorganizer.user.dto.*;
import hu.travelorganizer.user.mapper.UserMapper;
import hu.travelorganizer.user.service.UserService;
import hu.travelorganizer.user.service.UserServiceImpl;
import hu.travelorganizer.util.MapValidationErrorService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/auth")
public class AuthController {

    private final MapValidationErrorService mapValidationErrorService;

    private final UserService userService;

    private final UserMapper userMapper;
    private final AuthenticationManager authenticationManager;
    private final JwtUtils jwtUtils;


    @PostMapping("/register")
    public ResponseEntity<UserRegistrationResponseDTO> registerUser(
            @Valid @RequestBody UserRegisterDTO userRegisterDTO, BindingResult bindingResult
            ) {
            mapValidationErrorService.mapValidationService(bindingResult);
            UserRegistrationResponseDTO newUser = userService.saveUser(userRegisterDTO);

            return new ResponseEntity<>(newUser, HttpStatus.CREATED);
    }


    @PostMapping("/login")
    public ResponseEntity<UserLoginResponseDTO> authenticateUser(@Valid
                                                                 @RequestBody UserLoginDTO userLoginDTO, BindingResult bindingResult){
        mapValidationErrorService.mapValidationService(bindingResult);
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        userLoginDTO.getUsername(),
                        userLoginDTO.getPassword()
                )
        );
        SecurityContextHolder.getContext().setAuthentication(authentication);
        String jwt = "Bearer " + jwtUtils.generateJwtToken(authentication);

        return new ResponseEntity<>(new UserLoginResponseDTO(true, jwt), HttpStatus.OK);
    }

}
