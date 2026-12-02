package com.ems;

import com.ems.exception.DuplicateEmailException;
import com.ems.exception.ResourceNotFoundException;
import com.ems.model.Employee;
import com.ems.repository.EmployeeRepository;
import com.ems.service.EmployeeService;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class EmployeeServiceTest {

    @Mock
    private EmployeeRepository repository;

    @InjectMocks
    private EmployeeService service;

    private Employee sample() {
        Employee e = new Employee();
        e.setFirstName("Asha");
        e.setLastName("Rao");
        e.setEmail("asha@example.com");
        e.setDepartment("Engineering");
        e.setJobTitle("Developer");
        e.setSalary(90000.0);
        return e;
    }

    @Test
    void createSavesEmployeeWhenEmailIsNew() {
        Employee e = sample();
        when(repository.existsByEmail(e.getEmail())).thenReturn(false);
        when(repository.save(any(Employee.class))).thenAnswer(i -> i.getArgument(0));

        Employee saved = service.create(e);

        assertEquals("asha@example.com", saved.getEmail());
        verify(repository).save(e);
    }

    @Test
    void createRejectsDuplicateEmail() {
        Employee e = sample();
        when(repository.existsByEmail(e.getEmail())).thenReturn(true);

        assertThrows(DuplicateEmailException.class, () -> service.create(e));
        verify(repository, never()).save(any());
    }

    @Test
    void getByIdThrowsWhenMissing() {
        when(repository.findById(99L)).thenReturn(Optional.empty());

        assertThrows(ResourceNotFoundException.class, () -> service.getById(99L));
    }

    @Test
    void deleteRemovesExistingEmployee() {
        Employee e = sample();
        e.setId(1L);
        when(repository.findById(1L)).thenReturn(Optional.of(e));

        service.delete(1L);

        verify(repository).delete(e);
    }
}
