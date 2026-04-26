package hu.travelorganizer.global_exceptions;

import lombok.Getter;

@Getter
public class AlreadyExistsException extends RuntimeException {

    private String entity;
    private String field;

    public AlreadyExistsException(String entity, String field, String message) {
        super(message);
        this.entity = entity;
        this.field = field;


    }

}
