package A2HE181944_SE1941JV.a2congdxhe181944.dto.request;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class UserRequest {
    private String accountName;
    private String accountEmail;
}
