package hu.travelorganizer.global_exceptions;

import lombok.AllArgsConstructor;
import lombok.Getter;

@AllArgsConstructor
@Getter
public class NotFoundExceptionResponse {
    private final String field;
    private final String message;
}
