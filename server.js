const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Set EJS as the template engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware to serve static files (CSS)
app.use(express.static(path.join(__dirname, 'public')));

// Custom middleware to enforce working hours
app.use((req, res, next) => {
  const now = new Date();
  const day = now.getDay(); // Sunday = 0, Monday = 1, ..., Saturday = 6
  const hour = now.getHours();

  const isWeekday = day >= 1 && day <= 5;
  const isWorkingHour = hour >= 9 && hour < 17;

  if (isWeekday && isWorkingHour) {
    next();
  } else {
    res.send(`
      <html>
        <head>
          <title>Closed</title>
          <link rel="stylesheet" href="/style.css">
        </head>
        <body>
          <div class="closed">
            <h1>We are currently closed</h1>
            <p>Our business hours are Monday to Friday, 9 AM to 5 PM.</p>
          </div>
        </body>
      </html>
    `);
  }
});

// Routes
app.get('/', (req, res) => {
  res.render('home', { title: 'Home' });
});

app.get('/services', (req, res) => {
  res.render('services', { title: 'Our Services' });
});

app.get('/contact', (req, res) => {
  res.render('contact', { title: 'Contact Us' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});