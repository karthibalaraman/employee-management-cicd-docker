
const express = require('express');

const app = express();
const PORT = 5000;

app.use(express.json());

// Employee data
const employees = [
    {
        id: 1,
        name: "Karthick",
        role: "DevOps Engineer",
        department: "IT"
    },
    {
        id: 2,
        name: "Arun",
        role: "Software Developer",
        department: "Development"
    },
    {
        id: 3,
        name: "Priya",
        role: "HR Manager",
        department: "HR"
    }
];

// Home endpoint
app.get('/', (req, res) => {
    res.send('Welcome to Employee Management Application');
});

// Health endpoint
app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'UP',
        message: 'Employee application is healthy'
    });
});

// Get all employees
app.get('/employees', (req, res) => {
    res.status(200).json(employees);
});

// Get employee by ID
app.get('/employees/:id', (req, res) => {
    const employee = employees.find(
        emp => emp.id === Number(req.params.id)
    );

    if (!employee) {
        return res.status(404).json({
            message: 'Employee not found'
        });
    }

    res.status(200).json(employee);
});

// Add new employee
app.post('/employees', (req, res) => {
    const { name, role, department } = req.body;

    if (!name || !role || !department) {
        return res.status(400).json({
            message: 'Name, role and department are required'
        });
    }

    const newEmployee = {
        id: employees.length
            ? Math.max(...employees.map(emp => emp.id)) + 1
            : 1,
        name,
        role,
        department
    };

    employees.push(newEmployee);

    res.status(201).json({
        message: 'Employee added successfully',
        employee: newEmployee
    });
});

// Start application
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Employee application running on port ${PORT}`);
});
