-- Fictional practice dataset. Run in a new SQLite database.
CREATE TABLE IF NOT EXISTS sales (order_id TEXT PRIMARY KEY, order_date TEXT, region TEXT, product TEXT, category TEXT, channel TEXT, quantity INTEGER, unit_price NUMERIC, unit_cost NUMERIC);
INSERT OR IGNORE INTO sales VALUES ('ORD-001', '2026-01-02', 'North', 'Notebook', 'Stationery', 'Online', 2, 140, 90);
INSERT OR IGNORE INTO sales VALUES ('ORD-002', '2026-01-04', 'East', 'Laptop Stand', 'Accessories', 'Retail', 9, 800, 520);
INSERT OR IGNORE INTO sales VALUES ('ORD-003', '2026-01-06', 'West', 'Desk Lamp', 'Electronics', 'Online', 5, 650, 475);
INSERT OR IGNORE INTO sales VALUES ('ORD-004', '2026-01-08', 'North', 'Pen Set', 'Stationery', 'Retail', 12, 100, 55);
INSERT OR IGNORE INTO sales VALUES ('ORD-005', '2026-01-10', 'East', 'Notebook', 'Stationery', 'Retail', 8, 140, 90);
INSERT OR IGNORE INTO sales VALUES ('ORD-006', '2026-01-12', 'West', 'Notebook', 'Stationery', 'Online', 4, 140, 90);
INSERT OR IGNORE INTO sales VALUES ('ORD-007', '2026-01-14', 'North', 'Laptop Stand', 'Accessories', 'Retail', 11, 800, 520);
INSERT OR IGNORE INTO sales VALUES ('ORD-008', '2026-01-16', 'East', 'Desk Lamp', 'Electronics', 'Online', 7, 650, 475);
INSERT OR IGNORE INTO sales VALUES ('ORD-009', '2026-01-18', 'West', 'Pen Set', 'Stationery', 'Online', 3, 100, 55);
INSERT OR IGNORE INTO sales VALUES ('ORD-010', '2026-01-20', 'North', 'Notebook', 'Stationery', 'Retail', 10, 140, 90);
INSERT OR IGNORE INTO sales VALUES ('ORD-011', '2026-01-22', 'East', 'Notebook', 'Stationery', 'Online', 6, 140, 90);
INSERT OR IGNORE INTO sales VALUES ('ORD-012', '2026-01-24', 'West', 'Laptop Stand', 'Accessories', 'Retail', 2, 800, 520);
INSERT OR IGNORE INTO sales VALUES ('ORD-013', '2026-02-02', 'North', 'Desk Lamp', 'Electronics', 'Retail', 9, 650, 475);
INSERT OR IGNORE INTO sales VALUES ('ORD-014', '2026-02-04', 'East', 'Pen Set', 'Stationery', 'Online', 5, 100, 55);
INSERT OR IGNORE INTO sales VALUES ('ORD-015', '2026-02-06', 'West', 'Notebook', 'Stationery', 'Retail', 12, 140, 90);
INSERT OR IGNORE INTO sales VALUES ('ORD-016', '2026-02-08', 'North', 'Notebook', 'Stationery', 'Online', 8, 140, 90);
INSERT OR IGNORE INTO sales VALUES ('ORD-017', '2026-02-10', 'East', 'Laptop Stand', 'Accessories', 'Online', 4, 800, 520);
INSERT OR IGNORE INTO sales VALUES ('ORD-018', '2026-02-12', 'West', 'Desk Lamp', 'Electronics', 'Retail', 11, 650, 475);
INSERT OR IGNORE INTO sales VALUES ('ORD-019', '2026-02-14', 'North', 'Pen Set', 'Stationery', 'Online', 7, 100, 55);
INSERT OR IGNORE INTO sales VALUES ('ORD-020', '2026-02-16', 'East', 'Notebook', 'Stationery', 'Retail', 3, 140, 90);
INSERT OR IGNORE INTO sales VALUES ('ORD-021', '2026-02-18', 'West', 'Notebook', 'Stationery', 'Retail', 10, 140, 90);
INSERT OR IGNORE INTO sales VALUES ('ORD-022', '2026-02-20', 'North', 'Laptop Stand', 'Accessories', 'Online', 6, 800, 520);
INSERT OR IGNORE INTO sales VALUES ('ORD-023', '2026-02-22', 'East', 'Desk Lamp', 'Electronics', 'Retail', 2, 650, 475);
INSERT OR IGNORE INTO sales VALUES ('ORD-024', '2026-02-24', 'West', 'Pen Set', 'Stationery', 'Online', 9, 100, 55);
INSERT OR IGNORE INTO sales VALUES ('ORD-025', '2026-03-02', 'North', 'Notebook', 'Stationery', 'Online', 5, 140, 90);
INSERT OR IGNORE INTO sales VALUES ('ORD-026', '2026-03-04', 'East', 'Notebook', 'Stationery', 'Retail', 12, 140, 90);
INSERT OR IGNORE INTO sales VALUES ('ORD-027', '2026-03-06', 'West', 'Laptop Stand', 'Accessories', 'Online', 8, 800, 520);
INSERT OR IGNORE INTO sales VALUES ('ORD-028', '2026-03-08', 'North', 'Desk Lamp', 'Electronics', 'Retail', 4, 650, 475);
INSERT OR IGNORE INTO sales VALUES ('ORD-029', '2026-03-10', 'East', 'Pen Set', 'Stationery', 'Retail', 11, 100, 55);
INSERT OR IGNORE INTO sales VALUES ('ORD-030', '2026-03-12', 'West', 'Notebook', 'Stationery', 'Online', 7, 140, 90);
INSERT OR IGNORE INTO sales VALUES ('ORD-031', '2026-03-14', 'North', 'Notebook', 'Stationery', 'Retail', 3, 140, 90);
INSERT OR IGNORE INTO sales VALUES ('ORD-032', '2026-03-16', 'East', 'Laptop Stand', 'Accessories', 'Online', 10, 800, 520);
INSERT OR IGNORE INTO sales VALUES ('ORD-033', '2026-03-18', 'West', 'Desk Lamp', 'Electronics', 'Online', 6, 650, 475);
INSERT OR IGNORE INTO sales VALUES ('ORD-034', '2026-03-20', 'North', 'Pen Set', 'Stationery', 'Retail', 2, 100, 55);
INSERT OR IGNORE INTO sales VALUES ('ORD-035', '2026-03-22', 'East', 'Notebook', 'Stationery', 'Online', 9, 140, 90);
INSERT OR IGNORE INTO sales VALUES ('ORD-036', '2026-03-24', 'West', 'Notebook', 'Stationery', 'Retail', 5, 140, 90);

-- Start here: inspect data
SELECT * FROM sales LIMIT 5;
-- Revenue and profit per region
SELECT region, SUM(quantity * unit_price) AS revenue, SUM(quantity * (unit_price - unit_cost)) AS profit FROM sales GROUP BY region ORDER BY revenue DESC;
-- Your challenge: calculate totals by product and by month.
