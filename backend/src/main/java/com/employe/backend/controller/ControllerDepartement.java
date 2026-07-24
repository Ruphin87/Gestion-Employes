package com.employe.backend.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.employe.backend.dto.DepartementDTO;
import com.employe.backend.entity.Departement;
import com.employe.backend.service.impl.DepartementService;

@CrossOrigin
@RestController
@RequestMapping("/api/departements")
public class ControllerDepartement {

      private DepartementService departementService;


      public ControllerDepartement(DepartementService departementService) {
        this.departementService = departementService;
      }

      @PostMapping("/create")
      public ResponseEntity addDepartement(@RequestBody DepartementDTO dto){
        
        Departement departement = departementService.saveDepartement(dto);
        return ResponseEntity.ok(departement);
      }
    
}
