import Employee from "../models/employeeModel.js";

// Add Employee

export const addEmployee = async (req, res) => {
    try {
        const {
            name,
            employeeId,
            email,
            phone,
            department,
            designation,
            salary,
            joiningDate,
            status
        } = req.body;

        if (!name || !employeeId || !email || !phone ||
            !department || !designation || !salary ||
            !joiningDate || !status) {

            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const existingEmployee = await Employee.findOne({ employeeId });

        if (existingEmployee) {
            return res.status(409).json({
                message: "Employee already exists"
            });
        }

        const employee = new Employee({
            name,
            employeeId,
            email,
            phone,
            department,
            designation,
            salary,
            joiningDate,
            status,
            profileImage: req.file ? req.file.filename : ""
        });

        await employee.save();

        return res.status(201).json({
            message: "Employee added successfully",
            employee: employee
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to add employee"
        });
    }
};


// View All Employees

export const getAllEmployees = async (req, res) => {
    try {
        const employees = await Employee.find();

        return res.status(200).json({
            message: "Employees retrieved successfully",
            employees: employees
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to retrieve employees"
        });
    }
};


// View Single Employee

export const getSingleEmployee = async (req, res) => {
    try {
        const { employeeId } = req.params;

        const employee = await Employee.findOne({ employeeId });

        if (!employee) {
            return res.status(404).json({
                message: "Employee not found"
            });
        }

        return res.status(200).json({
            message: "Employee retrieved successfully",
            employee: employee
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to retrieve employee"
        });
    }
};


// Update Employee

export const updateEmployee = async (req, res) => {
    try {
        const { employeeId } = req.params;

        const {
            name,
            email,
            phone,
            department,
            designation,
            salary,
            joiningDate,
            status
        } = req.body;

        const employee = await Employee.findOneAndUpdate(
            { employeeId },
            {
                name,
                email,
                phone,
                department,
                designation,
                salary,
                joiningDate,
                status
            },
            { new: true, runValidators: true }
        );

        if (!employee) {
            return res.status(404).json({
                message: "Employee not found"
            });
        }

        return res.status(200).json({
            message: "Employee updated successfully",
            employee: employee
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to update employee"
        });
    }
};


// Delete Employee

export const deleteEmployee = async (req, res) => {
    try {
        const { employeeId } = req.params;

        const employee = await Employee.findOneAndDelete({ employeeId });

        if (!employee) {
            return res.status(404).json({
                message: "Employee not found"
            });
        }

        return res.status(200).json({
            message: "Employee deleted successfully"
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to delete employee"
        });
    }
};

// Search Employees

export const searchEmployees = async (req, res) => {
    try {
        const { name, email } = req.query;

        if (!name && !email) {
            return res.status(400).json({
                message: "Name or email is required"
            });
        }

        const query = {};

        if (name) {
            query.name = { $regex: name, $options: "i" };
        }

        if (email) {
            query.email = { $regex: email, $options: "i" };
        }

        const employees = await Employee.find(query);

        return res.status(200).json({
            message: "Employees retrieved successfully",
            employees: employees
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to search employees"
        });
    }
};


// Filter Employees

export const filterEmployees = async (req, res) => {
    try {
        const { department, designation, status } = req.query;

        if (!department && !designation && !status) {
            return res.status(400).json({
                message: "Filter criteria is required"
            });
        }

        const query = {};

        if (department) {
            query.department = department;
        }

        if (designation) {
            query.designation = designation;
        }

        if (status) {
            query.status = status;
        }

        const employees = await Employee.find(query);

        return res.status(200).json({
            message: "Employees filtered successfully",
            employees: employees
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to filter employees"
        });
    }
};