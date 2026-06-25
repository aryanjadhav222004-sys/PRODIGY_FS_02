const Employee = require('../models/Employee');
const { validateEmail, validatePhone } = require('../utils/validators');
const { Op } = require('sequelize');

exports.getAllEmployees = async (req, res) => {
  try {
    const { search, department, status, page = 1, limit = 10 } = req.query;
    
    let whereClause = {};
    
    if (search) {
      whereClause = {
        [Op.or]: [
          { firstName: { [Op.like]: `%${search}%` } },
          { lastName: { [Op.like]: `%${search}%` } },
          { email: { [Op.like]: `%${search}%` } },
        ],
      };
    }
    
    if (department) {
      whereClause.department = department;
    }
    
    if (status) {
      whereClause.status = status;
    }
    
    const offset = (page - 1) * limit;
    
    const { count, rows } = await Employee.findAndCountAll({
      where: whereClause,
      offset: parseInt(offset),
      limit: parseInt(limit),
      order: [['createdAt', 'DESC']],
    });
    
    return res.status(200).json({
      success: true,
      message: 'Employees retrieved successfully',
      data: rows,
      pagination: {
        total: count,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(count / limit),
      },
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve employees',
    });
  }
};

exports.getEmployeeById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const employee = await Employee.findByPk(id);
    
    if (!employee) {
      return res.status(404).json({
        success: false,
        message: 'Employee not found',
      });
    }
    
    return res.status(200).json({
      success: true,
      message: 'Employee retrieved successfully',
      data: employee,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve employee',
    });
  }
};

exports.createEmployee = async (req, res) => {
  try {
    const { firstName, lastName, email, phone, department, position, salary, joinDate, status } = req.body;
    
    // Validation
    if (!firstName || !lastName || !email || !phone || !department || !position || !joinDate) {
      return res.status(400).json({
        success: false,
        message: 'All required fields must be filled',
      });
    }
    
    if (!validateEmail(email)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid email format',
      });
    }
    
    if (!validatePhone(phone)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid phone number',
      });
    }
    
    // Check for duplicate email
    const existingEmployee = await Employee.findOne({
      where: { email },
    });
    
    if (existingEmployee) {
      return res.status(400).json({
        success: false,
        message: 'Email already exists',
      });
    }
    
    const employee = await Employee.create({
      firstName,
      lastName,
      email,
      phone,
      department,
      position,
      salary: salary || null,
      joinDate,
      status: status || 'Active',
    });
    
    return res.status(201).json({
      success: true,
      message: 'Employee created successfully',
      data: employee,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: 'Failed to create employee',
    });
  }
};

exports.updateEmployee = async (req, res) => {
  try {
    const { id } = req.params;
    const { firstName, lastName, email, phone, department, position, salary, joinDate, status } = req.body;
    
    const employee = await Employee.findByPk(id);
    
    if (!employee) {
      return res.status(404).json({
        success: false,
        message: 'Employee not found',
      });
    }
    
    // Validation
    if (email && email !== employee.email) {
      if (!validateEmail(email)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid email format',
        });
      }
      
      const existingEmployee = await Employee.findOne({
        where: { email },
      });
      
      if (existingEmployee) {
        return res.status(400).json({
          success: false,
          message: 'Email already exists',
        });
      }
    }
    
    if (phone && !validatePhone(phone)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid phone number',
      });
    }
    
    await employee.update({
      firstName: firstName || employee.firstName,
      lastName: lastName || employee.lastName,
      email: email || employee.email,
      phone: phone || employee.phone,
      department: department || employee.department,
      position: position || employee.position,
      salary: salary !== undefined ? salary : employee.salary,
      joinDate: joinDate || employee.joinDate,
      status: status || employee.status,
    });
    
    return res.status(200).json({
      success: true,
      message: 'Employee updated successfully',
      data: employee,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: 'Failed to update employee',
    });
  }
};

exports.deleteEmployee = async (req, res) => {
  try {
    const { id } = req.params;
    
    const employee = await Employee.findByPk(id);
    
    if (!employee) {
      return res.status(404).json({
        success: false,
        message: 'Employee not found',
      });
    }
    
    await employee.destroy();
    
    return res.status(200).json({
      success: true,
      message: 'Employee deleted successfully',
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: 'Failed to delete employee',
    });
  }
};

exports.getDashboardStats = async (req, res) => {
  try {
    const totalEmployees = await Employee.count();
    const activeEmployees = await Employee.count({
      where: { status: 'Active' },
    });
    const departments = await Employee.findAll({
      attributes: ['department'],
      raw: true,
      group: ['department'],
    });
    
    const recentEmployees = await Employee.findAll({
      order: [['createdAt', 'DESC']],
      limit: 5,
    });
    
    return res.status(200).json({
      success: true,
      message: 'Dashboard stats retrieved successfully',
      data: {
        totalEmployees,
        activeEmployees,
        departmentsCount: departments.length,
        departments: departments.map(d => d.department),
        recentEmployees,
      },
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve dashboard stats',
    });
  }
};
