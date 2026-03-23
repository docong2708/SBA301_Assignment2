package A2HE181944_SE1941JV.a2congdxhe181944.dto.response;

import A2HE181944_SE1941JV.a2congdxhe181944.entity.NewsArticle;
import lombok.Builder;
import lombok.Data;

import java.util.List;
@Data
@Builder
public class UserResponse {
    private Integer accountId;
    private String accountName;
    private String accountEmail;
    private Integer accountRole;
}
