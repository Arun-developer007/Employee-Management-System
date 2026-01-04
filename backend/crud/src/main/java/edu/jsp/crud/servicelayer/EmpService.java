package edu.jsp.crud.servicelayer;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import edu.jsp.crud.entitylayer.Employee;
import edu.jsp.crud.repositorylayer.Emprepository;

@Service
public class EmpService {

	@Autowired
	public Emprepository emprepository;

	// ! 1. save Employee
	public Employee saveemp(Employee emp) {
		return emprepository.save(emp);
	}

	// ! 2. Delete Employee

	public Employee deteteId(int id) {

		Optional<Employee> o1 = emprepository.findById(id);

		if (o1.isPresent()) {
			Employee emp = o1.get();
			emprepository.deleteById(id);
			return emp;

		}
		return null;
	}

	// ! 3. Update Employee

	public Employee updateId(int id, Employee emp) {
		Optional<Employee> o1 = emprepository.findById(id);

		if (o1.isPresent()) {
			Employee e1 = o1.get();

			e1.setEmployeeid(emp.getEmployeeid());
			e1.setEmployeename(emp.getEmployeename());
			e1.setEmployeerole(emp.getEmployeerole());
			e1.setEmpsalary(emp.getEmpsalary());
			e1.setEmployeeemail(emp.getEmployeeemail());

			return e1;
		}
		return null;

	}

	// ! 4. FetchById

	public Employee fetchById(int id) {
		return emprepository.findById(id).orElse(null);
	}
	
	
	// ! 5. fetchAll
	public List<Employee> fetchAll()
	{
		return emprepository.findAll();
	}

}
