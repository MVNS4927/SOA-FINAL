package com.marketgrid.user.service;

import com.marketgrid.user.dto.UserDto;
import com.marketgrid.user.exception.ResourceNotFoundException;
import com.marketgrid.user.model.User;
import com.marketgrid.user.repository.UserRepository;
import org.springframework.stereotype.Service;

@Service
public class UserService {

    private final UserRepository userRepository;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public UserDto getById(Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found: " + id));
        return UserDto.from(user);
    }

    public boolean existsById(Long id) {
        return userRepository.existsById(id);
    }
}