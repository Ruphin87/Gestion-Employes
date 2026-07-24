package com.employe.backend.service;

import java.util.List;
import java.util.Optional;

import com.employe.backend.dto.EmployeDTO;
import com.employe.backend.entity.Employe;

public interface InterEmploye {
   List<Employe> getAllEmployes();
   Optional <Employe> searchEmployebyId(long id);
   Employe saveEmploye(EmployeDTO employe);
   void deleteEmployeById(long id);
   Employe updateEmploye(long id, EmployeDTO employe);
}
