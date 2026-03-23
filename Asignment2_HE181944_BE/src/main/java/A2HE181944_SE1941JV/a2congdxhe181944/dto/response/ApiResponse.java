package A2HE181944_SE1941JV.a2congdxhe181944.dto.response;

import lombok.*;
import lombok.experimental.FieldDefaults;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@FieldDefaults(level = AccessLevel.PRIVATE)

public class ApiResponse<T> {
    private  String status ;
    private int code;
    private String message;
    private T data;
}

