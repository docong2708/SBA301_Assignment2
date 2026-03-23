package A2HE181944_SE1941JV.a2congdxhe181944.dto.response;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;
import java.util.List;

@Getter
@Setter
@AllArgsConstructor
public class JwtResponse {
    private String token;
    private Integer id;
    private String email;
    private List<String> roles;

}
