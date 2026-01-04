package edu.jsp.crud.repositorylayer;

import org.springframework.data.jpa.repository.JpaRepository;

import edu.jsp.crud.entitylayer.Employee;

public interface Emprepository extends JpaRepository<Employee, Integer> {

	
	
	
}
