package hu.travelorganizer.global_exceptions;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

@AllArgsConstructor
@Getter
@Setter
public class AlreadyExistsExceptionResponse {

    private final String entity;
    private final String field;
    private final String message;
}
