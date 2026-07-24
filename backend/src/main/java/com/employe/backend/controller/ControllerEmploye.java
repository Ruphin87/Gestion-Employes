package com.employe.backend.controller;

import java.util.List;
import java.util.Optional;


import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.employe.backend.dto.EmployeDTO;
import com.employe.backend.entity.Employe;
import com.employe.backend.service.impl.EmployeService;

@CrossOrigin
@RestController
@RequestMapping("/api/employes")
public class ControllerEmploye {
 
     private EmployeService employeService;

     public ControllerEmploye(EmployeService employeService) {
        this.employeService = employeService;
     }

     @GetMapping
     public List<Employe>  getAllEmployes() {
        return employeService.getAllEmployes();
     }

     @GetMapping("/{id}")
     public ResponseEntity<Employe> getEmployeById(@PathVariable long id) {
        return employeService.searchEmployebyId(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
     }
    
     @PostMapping("/create")
     public ResponseEntity<Employe> addEmploye (@RequestBody EmployeDTO dto){
        
        Employe employe = employeService.saveEmploye(dto);
        return ResponseEntity.ok(employe);
     }

     @DeleteMapping("/{id}")
     public ResponseEntity<Void> deleteEmployeById(@PathVariable long id){
        
        employeService.deleteEmployeById(id);
        return ResponseEntity.ok().build();
     }

    @PutMapping("/update")
     public ResponseEntity<Employe> updateEmploye(@PathVariable long id, @RequestBody EmployeDTO dto) {
        Employe employe = employeService.updateEmploye(id, dto);
        return ResponseEntity.ok(employe);
     }

}
