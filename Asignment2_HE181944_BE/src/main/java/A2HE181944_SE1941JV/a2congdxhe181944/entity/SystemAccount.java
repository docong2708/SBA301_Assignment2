package A2HE181944_SE1941JV.a2congdxhe181944.entity;

import jakarta.persistence.*;
import lombok.*;

import java.util.List;

@Entity
@Table(name = "SystemAccount")
@Getter
@Setter
public class SystemAccount {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "AccountID")
    private Integer id;

    @Column(name = "AccountName")
    private String name;

    @Column(name = "AccountEmail")
    private String email;

    @Column(name = "AccountRole")
    private Integer role;

    @Column(name = "AccountPassword")
    private String password;
}