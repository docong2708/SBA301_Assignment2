package A2HE181944_SE1941JV.a2congdxhe181944.repository;

import A2HE181944_SE1941JV.a2congdxhe181944.entity.SystemAccount;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface AccountRepository extends JpaRepository<SystemAccount, Long> {
    Optional<SystemAccount> findByEmail(String email);
    Optional<SystemAccount> findById(Integer accountId);
}
