package hu.travelorganizer.util;

import hu.travelorganizer.global_exceptions.NotFoundException;
import hu.travelorganizer.security.service.UserDetailsImpl;
import hu.travelorganizer.user.dto.UserResponseDTO;
import hu.travelorganizer.user.mapper.UserMapper;
import hu.travelorganizer.user.model.User;
import hu.travelorganizer.user.repository.UserRepository;
import hu.travelorganizer.user.service.UserService;
import lombok.AllArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

@Service
@AllArgsConstructor
public class BaseUserService {

    private final UserRepository userRepository;

    public User getCurrentUser(){
    Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
    UserDetailsImpl currentUser = (UserDetailsImpl) authentication.getPrincipal();
    return userRepository.findById(currentUser.getUser().getId()).orElseThrow(() -> new NotFoundException("User", "User not found"));

    }

}
