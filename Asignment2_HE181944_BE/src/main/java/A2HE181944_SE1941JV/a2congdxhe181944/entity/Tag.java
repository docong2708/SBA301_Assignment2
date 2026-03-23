package A2HE181944_SE1941JV.a2congdxhe181944.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;


@Entity
@Table(name = "Tag")
@Getter
@Setter
public class Tag {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "TagID")
    private Integer id;

    @Column(name = "TagName")
    private String name;

    @Column(name = "Note")
    private String note;
}
