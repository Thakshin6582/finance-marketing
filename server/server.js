import 'dotenv/config';
import express from 'express';
import db from './db.js';

const app = express();
app.use(express.json());
const route = fn => (req, res, next) => Promise.resolve(fn(req,res)).catch(next);
const query = async (sql, params = []) => (await db.execute(sql, params))[0];

async function summary() {
  const [result] = await query(`SELECT
    COALESCE(SUM(CASE WHEN type='Income' THEN amount ELSE 0 END),0) AS totalIncome,
    COALESCE(SUM(CASE WHEN type='Expense' THEN amount ELSE 0 END),0) AS totalExpenses,
    COALESCE(SUM(CASE WHEN type='Income' THEN amount ELSE -amount END),0) AS netBalance
    FROM transactions`);
  return result;
}
const list = type => type
  ? query('SELECT id,description,amount,type,date FROM transactions WHERE type=? ORDER BY date DESC,id DESC',[type])
  : query('SELECT id,description,amount,type,date FROM transactions ORDER BY date DESC,id DESC');
const invoices = () => query('SELECT id,customer,amount,status FROM invoices ORDER BY id ASC');
const validText = (v,max) => typeof v === 'string' && v.trim().length > 0 && v.trim().length <= max;
const validAmount = v => (typeof v === 'string' || typeof v === 'number') && /^\d{1,10}(\.\d{1,2})?$/.test(String(v)) && Number(v) > 0;

app.get('/', (req,res) => res.send('Finance Marketing Backend is Running'));
app.get('/api/health', route(async (req,res) => { await query('SELECT 1'); res.json({ status:'ok', database:'connected' }); }));
app.get('/api/dashboard', route(async (req,res) => {
  const [totals, transactions] = await Promise.all([summary(), query('SELECT id,description,amount,type,date FROM transactions ORDER BY date DESC,id DESC LIMIT 5')]);
  res.json({ ...totals, transactions });
}));
for (const [path, type] of [['income','Income'],['expenses','Expense']]) {
  app.get('/api/' + path, route(async (req,res) => {
    const [transactions, rows] = await Promise.all([list(type), query('SELECT COALESCE(SUM(amount),0) AS total FROM transactions WHERE type=?',[type])]);
    res.json({ total:rows[0].total, transactions });
  }));
}
app.get('/api/transactions', route(async (req,res) => res.json(await list())));
app.post('/api/transactions', route(async (req,res) => {
  const { description, amount, type } = req.body || {};
  if (!validText(description,120) || !validAmount(amount) || !['Income','Expense'].includes(type)) {
    return res.status(400).json({ message:'Enter a valid description, amount greater than zero (up to two decimals), and transaction type.' });
  }
  const date = new Intl.DateTimeFormat('en-CA', {timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
  const result = await query('INSERT INTO transactions (description,amount,type,date) VALUES (?,?,?,?)',[description.trim(),String(amount),type,date]);
  res.status(201).json({ id:result.insertId, description:description.trim(), amount:String(amount), type, date });
}));
app.get('/api/invoices', route(async (req,res) => res.json(await invoices())));
app.post('/api/invoices', route(async (req,res) => {
  const { customer, amount } = req.body || {};
  if (!validText(customer,100) || !validAmount(amount)) return res.status(400).json({message:'Enter a valid customer and amount greater than zero (up to two decimals).'});
  const result = await query('INSERT INTO invoices (customer,amount) VALUES (?,?)',[customer.trim(),String(amount)]);
  res.status(201).json({id:result.insertId,customer:customer.trim(),amount:String(amount),status:'Pending'});
}));
app.get('/api/payments', route(async (req,res) => {
  const [rows, totals] = await Promise.all([invoices(),query(`SELECT COALESCE(SUM(CASE WHEN status='Paid' THEN amount ELSE 0 END),0) AS paid, COALESCE(SUM(CASE WHEN status='Pending' THEN amount ELSE 0 END),0) AS pending FROM invoices`)]);
  res.json({ ...totals[0], invoices:rows });
}));
app.patch('/api/invoices/:id/paid', route(async (req,res) => {
  const id = Number(req.params.id);
  if (!Number.isSafeInteger(id) || id <= 0) return res.status(400).json({message:'Invalid invoice number.'});
  const result = await query("UPDATE invoices SET status='Paid' WHERE id=?",[id]);
  if (!result.affectedRows) {
    const rows = await query('SELECT id FROM invoices WHERE id=?',[id]);
    if (!rows.length) return res.status(404).json({message:'Invoice not found.'});
  }
  res.json({id,status:'Paid'});
}));
app.get('/api/reports', route(async (req,res) => {
  const { totalIncome, totalExpenses } = await summary();
  res.json({ totalIncome, totalExpenses });
}));
// Settings: expense categories are stored in MySQL; currency remains INR.
app.get('/api/settings', route(async (req,res) => {
  const categories = await query('SELECT id,name FROM categories ORDER BY id ASC');
  res.json({ categories, currency:'INR' });
}));
app.post('/api/categories', route(async (req,res) => {
  const { name } = req.body || {};
  if (!validText(name,60)) return res.status(400).json({message:'Enter a category name (1–60 characters).'});
  try {
    const result = await query('INSERT INTO categories (name) VALUES (?)',[name.trim()]);
    res.status(201).json({id:result.insertId,name:name.trim()});
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') return res.status(409).json({message:'Category already exists.'});
    throw err;
  }
}));
app.use((req,res) => res.status(404).json({ message:'API route not found.' }));
app.use((err,req,res,next) => {
  console.error(err.message);
  if (err.status === 400) return res.status(400).json({message:'Invalid JSON request.'});
  res.status(500).json({message:'Database or server error. Check MySQL and server/.env.'});
});
const port = Number(process.env.PORT || 5001);
const server = app.listen(port,'127.0.0.1',() => console.log(`Finance Marketing Backend is Running: http://localhost:${port}`));
server.on('error', err => {
  console.error(err.code === 'EADDRINUSE' ? `Port ${port} is already in use. Stop the old backend or change PORT and the Vite proxy together.` : err.message);
  process.exit(1);
});
