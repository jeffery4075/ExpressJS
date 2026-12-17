import Employee from "./models/employeeModel";


//Add Employee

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
        } = req.body

        if (!name || !employeeId || !email || !phone ||
            !department || !designation || !salary ||
            !joiningDate || !status) {

            return res.status(400).json({
                message: "All the field are required"
            })
        }
        const existingEmployee = await Employee.findById({ employeeId })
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
            status
        })
        await employee.save();
    } catch (error) {
        return res.status(500).json({
            messaage: "Registration failed"
        })
    }
}
//View all the employee

export const viewAllEmployees = async (req, res) => {
    try {
        const employees = await Employee.find();

        return res.status(200).json({
            message: "Employees fetched successfully",
            employeesDetails: employees
        })
    } catch (error) {
        return res.status(500).json({
            message: "Failed to fetch employees"
        })
    }
}

//View single employee

export const getSingleEmployee = async (req, res) => {
    try {
        const { employeeId } = req.parms;

        if (!employeeId) {
            return res.status(404).json({
                messaage: "Employee not found"
            })
        }

        const employee = await Employee.findById({ employeeId });

        return res.status(200).json({
            message: "Employee retrieved successfully",
            employeesDetails: employee
        })
    } catch (error) {
        return res.status(500).json({
            message: "Failed to retrieve employee"
        });
    }

}

//Update Employee
export const updateEmployee = async (req, res) => {
    try {
        const { employeeId } = req.parms;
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

        const newEmployeeDetails = new Employee.findByIdAndUpdate(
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
            { runValidators: true, new: true }
        )

        if (!newEmployeeDetails) {
            return res.status(404).json({
                message: "Employee not found"
            });
        }
        return res.status(200).json({
            message: "Employee updated successfully",
            employee: newEmployeeDetails
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to update employee"
        })
    }
}

//Delete Employee

export const deleteEmployee = async (req, res) => {
    try {
        const { employeeId } = req.parms

        const employee = await Employee.findByIdAndDelete({ employeeId })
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
}