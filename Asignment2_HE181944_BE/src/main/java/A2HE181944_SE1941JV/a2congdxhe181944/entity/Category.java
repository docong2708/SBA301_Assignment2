package A2HE181944_SE1941JV.a2congdxhe181944.entity;

import jakarta.persistence.*;
import lombok.*;

import java.util.List;

@Entity
@Table(name = "Category")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Category {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "CategoryID")
    private Integer id;

    @Column(name = "CategoryName", nullable = false)
    private String name;

    @Column(name = "CategoryDesciption", nullable = false)
    private String description;

    @Column(name = "IsActive")
    private Boolean isActive;

    @ManyToOne
    @JoinColumn(name = "ParentCategoryID")
    private Category parent;

    @OneToMany(mappedBy = "parent")
    private List<Category> children;
}