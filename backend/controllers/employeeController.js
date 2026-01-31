import Employee from "../models/Employee.js";

// CREATE
export const addEmployee = async (req, res) => {
  try {
    console.log("BODY RECEIVED:", req.body); // ⭐ IMPORTANT

    const employee = new Employee(req.body);
    await employee.save();

    res.status(201).json(employee);
  } catch (error) {
    console.error("ADD ERROR:", error.message); // ⭐ IMPORTANT
    res.status(400).json({ message: error.message });
  }
};

// READ
export const getEmployees = async (req, res) => {
  try{
  const employees = await Employee.find();
  res.json(employee);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// UPDATE
export const updateEmployee = async (req, res) => {
  const employee = await Employee.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(employee);
};

// DELETE
export const deleteEmployee = async (req, res) => {
  await Employee.findByIdAndDelete(req.params.id);
  res.json({ message: "Employee deleted" });
};