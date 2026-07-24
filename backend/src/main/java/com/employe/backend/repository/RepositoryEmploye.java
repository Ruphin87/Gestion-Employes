package com.employe.backend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.employe.backend.entity.Employe;

@Repository
public interface RepositoryEmploye extends JpaRepository<Employe, Long> {

    boolean existsById(Long id); 


    boolean existsByNom(String nom);        


    boolean existsByNomAndPrenom(String nom, String prenom);

    boolean existsByEmail(String email);



}