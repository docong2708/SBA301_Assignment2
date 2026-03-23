package A2HE181944_SE1941JV.a2congdxhe181944.dto.request;

import lombok.Data;

import java.util.List;
import java.util.Set;

@Data
public class NewsArticleRequest {
    private String newsTitle;
    private String headline;
    private String newsContent;
    private String newsSource;
    private Integer newsStatus;
    private Integer categoryId;
    private Integer accountId;
    private List<Integer> tagIds;
}