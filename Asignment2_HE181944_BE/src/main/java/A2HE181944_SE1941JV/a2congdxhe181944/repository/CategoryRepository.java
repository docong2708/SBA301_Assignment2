package A2HE181944_SE1941JV.a2congdxhe181944.repository;

import A2HE181944_SE1941JV.a2congdxhe181944.entity.Category;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface CategoryRepository extends JpaRepository<Category, Integer> {
}
