package A2HE181944_SE1941JV.a2congdxhe181944.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;
import java.util.HashSet;
import java.util.Set;

@Entity
@Table(name = "NewsArticle")
@Getter
@Setter
public class NewsArticle {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "NewsArticleID")
    private Integer id;

    @Column(name = "NewsTitle")
    private String title;

    @Column(name = "Headline", nullable = false)
    private String headline;

    @Column(name = "CreatedDate")
    private java.time.LocalDateTime createdDate;

    @Column(name = "NewsContent")
    private String content;

    @Column(name = "NewsSource")
    private String source;

    @Column(name = "NewsStatus")
    private Boolean status;

    @Column(name = "ModifiedDate")
    private java.time.LocalDateTime modifiedDate;

    @ManyToOne
    @JoinColumn(name = "CategoryID")
    private Category category;

    @ManyToOne
    @JoinColumn(name = "CreatedByID")
    private SystemAccount createdBy;

    @ManyToOne
    @JoinColumn(name = "UpdatedByID")
    private SystemAccount updatedBy;

    @ManyToMany
    @JoinTable(
            name = "NewsTag",
            joinColumns = @JoinColumn(name = "NewsArticleID"),
            inverseJoinColumns = @JoinColumn(name = "TagID")
    )
    private java.util.List<Tag> tags;
}
