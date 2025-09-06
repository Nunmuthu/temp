var express = require('express');
var router = express.Router();
const mongoose = require('mongoose');


// Student Schema
const studentSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true }, // custom student ID
  name: { type: String, required: true },
  age: { type: Number, required: true },
  major: { type: String, required: true },
});

const Student = mongoose.model('Student', studentSchema);

// ---------------------- CRUD ROUTES ----------------------

// CREATE student
router.post('/', async (req, res) => {
  try {
    const student = await Student.create(req.body);
    res.status(201).json({ message: 'Student created', student });
  } catch (err) {
    res.status(400).json({ error: 'Creation failed', details: err.message });
  }
});

// READ all students
router.get('/', async (req, res) => {
  try {
    const students = await Student.find();
    const formatted = students.map(s => ({
      id: s.id,
      name: s.name,
      age: s.age,
      major: s.major,
    }));
    res.json(formatted);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch students' });
  }
});

// READ single student by custom ID
router.get('/:id', async (req, res) => {
  try {
    const student = await Student.findOne({ id: req.params.id });
    if (!student) return res.status(404).json({ error: 'Student not found' });

    res.json({
      id: student.id,
      name: student.name,
      age: student.age,
      major: student.major,
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch student' });
  }
});

// UPDATE student by custom ID
router.put('/:id', async (req, res) => {
  try {
    const student = await Student.findOneAndUpdate({ id: req.params.id }, req.body, { new: true });
    if (!student) return res.status(404).json({ error: 'Student not found' });

    res.json({ message: 'Student updated', student });
  } catch (err) {
    res.status(400).json({ error: 'Update failed', details: err.message });
  }
});

// DELETE student by custom ID
router.delete('/:id', async (req, res) => {
  try {
    const result = await Student.findOneAndDelete({ id: req.params.id });
    if (!result) return res.status(404).json({ error: 'Student not found' });

    res.json({ message: 'Student deleted' });
  } catch (err) {
    res.status(400).json({ error: 'Delete failed' });
  }
});
module.exports = router;