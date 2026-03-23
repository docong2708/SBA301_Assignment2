package A2HE181944_SE1941JV.a2congdxhe181944.dto.response;

import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Set;

@Data
@Builder
public class NewsArticleResponse {
    private Integer newsArticleId;
    private String newsTitle;
    private String headline;
    private LocalDateTime createdDate;
    private String newsContent;
    private String newsSource;
    private Integer newsStatus;
    private LocalDateTime modifiedDate;
    private CategoryResponse category;
    private UserResponse createdBy;
    private List<TagResponse> tags;
}
