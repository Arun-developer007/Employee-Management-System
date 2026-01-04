package edu.jsp.crud.controllerlayer;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import edu.jsp.crud.entitylayer.Employee;
import edu.jsp.crud.servicelayer.EmpService;
import jakarta.transaction.Transactional;

@RestController
@Transactional
@CrossOrigin(origins = "http://localhost:5173", allowedHeaders = "*", methods = { RequestMethod.GET,
		RequestMethod.DELETE, RequestMethod.POST, RequestMethod.PATCH, RequestMethod.PUT })

public class EmpController {

	@Autowired
	public EmpService empservice;

	// ! 1. Postmapping

	// ! save employee
	@PostMapping("/saveemp")
	public Employee saveemp(@RequestBody Employee emp) {
		return empservice.saveemp(emp);
	}

	// ! 2. Deletemapping

	@DeleteMapping("/delete/{id}")
	public Employee deleteId(@PathVariable int id) {
		return empservice.deteteId(id);
	}

	// ! 3. PutMapping

	@PutMapping("/update/{id}")
	public Employee updateId(@PathVariable int id, @RequestBody Employee emp) {
		return empservice.updateId(id, emp);
	}

	// ! 4. getMapping
	@GetMapping("/getid")
	public Employee fetchById(@RequestParam int id) {
		return empservice.fetchById(id);
	}

	// ! 5. fetchAll
	@GetMapping("/getall")
	public List<Employee> fetchAll() {
		return empservice.fetchAll();
	}

}
