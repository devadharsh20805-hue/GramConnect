const express = require('express');
const router = express.Router();
const db = require('../config/db');

// Get workers (with optional category and search filters)
router.get('/', async (req, res) => {
  try {
    const { category, search, area } = req.query;
    let query = `
      SELECT w.*, c.name_en as category_name_en, c.name_ml as category_name_ml 
      FROM workers w 
      LEFT JOIN categories c ON w.category_id = c.id
      WHERE 1=1
    `;
    const params = [];

    if (category) {
      query += ` AND w.category_id = ?`;
      params.push(category);
    }
    
    if (search) {
      query += ` AND (w.name LIKE ? OR c.name_en LIKE ? OR c.name_ml LIKE ?)`;
      params.push(`%${search}%`, `%${search}%`, `%${search}%`);
    }

    if (area) {
      query += ` AND w.area LIKE ?`;
      params.push(`%${area}%`);
    }

    const [rows] = await db.query(query, params);
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
});

// Get a single worker by ID
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT w.*, c.name_en as category_name_en, c.name_ml as category_name_ml 
      FROM workers w 
      LEFT JOIN categories c ON w.category_id = c.id 
      WHERE w.id = ?
    `, [req.params.id]);
    
    if (rows.length === 0) {
      return res.status(404).json({ message: 'Worker not found' });
    }
    res.json(rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
});

module.exports = router;
