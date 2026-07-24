package com.employe.backend.service;


import com.employe.backend.dto.DepartementDTO;
import com.employe.backend.entity.Departement;


public interface InterDepartement {

    Departement saveDepartement(DepartementDTO departement);

}
