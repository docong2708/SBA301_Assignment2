package A2HE181944_SE1941JV.a2congdxhe181944.repository;

import A2HE181944_SE1941JV.a2congdxhe181944.entity.Tag;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
@Repository
public interface TagRepository extends JpaRepository<Tag, Integer> {
}
