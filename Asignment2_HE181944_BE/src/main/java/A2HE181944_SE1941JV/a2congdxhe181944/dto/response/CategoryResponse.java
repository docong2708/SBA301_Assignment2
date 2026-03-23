package A2HE181944_SE1941JV.a2congdxhe181944.dto.response;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class CategoryResponse {
    private Integer categoryId;
    private String categoryName;
    private String categoryDescription;
}
