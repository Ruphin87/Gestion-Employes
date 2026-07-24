package com.employe.backend.service.impl;


import com.employe.backend.repository.RepositoryDepartement;
import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.employe.backend.dto.EmployeDTO;
import com.employe.backend.entity.Employe;
import com.employe.backend.repository.RepositoryEmploye;
import com.employe.backend.service.InterEmploye;


@Service
public class EmployeService implements InterEmploye {
    private final RepositoryDepartement repositoryDepartement;
    private RepositoryEmploye repositoryEmploye;

    public EmployeService(RepositoryEmploye repositoryEmploye, RepositoryDepartement repositoryDepartement){
           this.repositoryEmploye = repositoryEmploye;
           this.repositoryDepartement = repositoryDepartement;
    }


    @Override
    public List<Employe> getAllEmployes() {
        
        return repositoryEmploye.findAll();
    }

    @Override
    public Optional<Employe> searchEmployebyId(long id) {   
          if(repositoryEmploye.existsById(id)){
            return repositoryEmploye.findById(id);
          }else{
            System.out.println("L'id n'est pas dans liste d'employe");

            return Optional.empty();
          }
    }
    @Override
    public Employe saveEmploye(EmployeDTO employe) {
       
        Employe e = new Employe();
        e.setNom(employe.getNom());
        e.setPrenom(employe.getPrenom());
        e.setEmail(employe.getEmail());
        e.setPoste(employe.getPoste());
        e.setDepartement(employe.getDepartement());

        return repositoryEmploye.save(e);
    }

    @Override
    public void deleteEmployeById(long id) {

       if(repositoryEmploye.existsById(id)){
        repositoryEmploye.deleteById(id);
         }else{
            System.out.println("L'id n'est pas dans liste d'employe");
         }

        
    }

    @Override
    public Employe updateEmploye(long id, EmployeDTO employe) {
           
        Optional<Employe> existingEmploye = repositoryEmploye.findById(id);
            if (existingEmploye.isPresent()) {
                Employe e = existingEmploye.get();
                e.setNom(employe.getNom());
                e.setPrenom(employe.getPrenom());
                e.setEmail(employe.getEmail());
                e.setPoste(employe.getPoste());
                e.setDepartement(employe.getDepartement());
                return repositoryEmploye.save(e);
            } else {
                System.out.println("L'employé avec l'ID " + id + " n'existe pas.");
                return null;
            }

    }
    



 
    
}
