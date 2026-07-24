package com.employe.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.employe.backend.entity.Departement;

@Repository
public interface RepositoryDepartement extends JpaRepository<Departement, Long> {

   
     boolean existsById(long id);

}