package hu.travelorganizer.global_exceptions;


import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.BadCredentialsException;

import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice
public class GlobalExceptionHandler {


    @ExceptionHandler(AlreadyExistsException.class)
    public ResponseEntity<AlreadyExistsExceptionResponse> handleAlreadyExistsException(AlreadyExistsException ex){
        AlreadyExistsExceptionResponse response =
                new AlreadyExistsExceptionResponse(
                        ex.getEntity(),
                        ex.getField(),
                        ex.getMessage()
                );

        return ResponseEntity.status(HttpStatus.CONFLICT).body(response);
    }

    @ExceptionHandler(NotFoundException.class)
    public ResponseEntity<NotFoundExceptionResponse> handleNotFoundException(NotFoundException ex){
        NotFoundExceptionResponse response = new NotFoundExceptionResponse(
                ex.getField(),
                ex.getMessage()
        );
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);
    }

    @ExceptionHandler(ValidationErrorException.class)
    public ResponseEntity<ValidationErrorExceptionResponse> handleValidationErrorException(ValidationErrorException ex){

        ValidationErrorExceptionResponse response = new ValidationErrorExceptionResponse(
                ex.getMsg()
        );
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(response);
    }

    @ExceptionHandler(BadCredentialsException.class)
    public ResponseEntity<String> handleBadCredentialsException(BadCredentialsException ex){
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid username or password");
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<String> handleGenericException(Exception ex){
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Unexpected error occurred");
    }
}
