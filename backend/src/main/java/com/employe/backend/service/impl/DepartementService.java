package com.employe.backend.service.impl;

import org.springframework.stereotype.Service;

import com.employe.backend.dto.DepartementDTO;
import com.employe.backend.entity.Departement;
import com.employe.backend.repository.RepositoryDepartement;
import com.employe.backend.service.InterDepartement;




@Service
public class DepartementService implements InterDepartement {
    private RepositoryDepartement repositoryDepartement;

    public DepartementService(RepositoryDepartement repositoryDepartement){
        this.repositoryDepartement = repositoryDepartement;
    }

    @Override
    public Departement saveDepartement(DepartementDTO departement) {
        
        Departement d = new Departement();
        d.setNom(departement.getNom());
        return repositoryDepartement.save(d);
    }

 
    

    


    
}
