
const express = require('express');

const app = express();
const PORT = 3000;

// Middleware to read JSON data from requests
app.use(express.json());

// Temporary user data
let users = [
    { id: 1, name: 'Alice', email: 'alice@gmail.com' },
    { id: 2, name: 'Bob', email: 'bob@gmail.com' },
    { id: 3, name: 'Charlie', email: 'charlie@gmail.com' }
];

// Home route
app.get('/', (req, res) => {
    res.send('Welcome to User Management REST API!');
});

// 1. GET: Retrieve all users
app.get('/users', (req, res) => {
    res.status(200).json({
        message: 'Users retrieved successfully',
        data: users
    });
});

// 2. GET: Retrieve a user by ID
app.get('/users/:id', (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            message: 'Invalid user ID'
        });
    }

    const user = users.find(user => user.id === id);

    if (!user) {
        return res.status(404).json({
            message: 'User not found'
        });
    }

    res.status(200).json({
        message: 'User found successfully',
        data: user
    });
});

// 3. POST: Create a new user
app.post('/users', (req, res) => {
    const { name, email } = req.body;

    if (!name || !email ||
        typeof name !== 'string' ||
        typeof email !== 'string' ||
        !name.trim() || !email.trim()) {
        return res.status(400).json({
            message: 'Name and email are required'
        });
    }

    const newUser = {
        id: users.length > 0
            ? Math.max(...users.map(user => user.id)) + 1
            : 1,
        name: name.trim(),
        email: email.trim()
    };

    users.push(newUser);

    res.status(201).json({
        message: 'User created successfully',
        data: newUser
    });
});

// 4. PUT: Update an existing user
app.put('/users/:id', (req, res) => {
    const id = Number(req.params.id);
    const { name, email } = req.body;

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            message: 'Invalid user ID'
        });
    }

    const user = users.find(user => user.id === id);

    if (!user) {
        return res.status(404).json({
            message: 'User not found'
        });
    }

    if (
        !name || !email ||
        typeof name !== 'string' ||
        typeof email !== 'string' ||
        !name.trim() || !email.trim()
    ) {
        return res.status(400).json({
            message: 'Valid name and email are required'
        });
    }

    user.name = name.trim();
    user.email = email.trim();

    res.status(200).json({
        message: 'User updated successfully',
        data: user
    });
});

// 5. DELETE: Delete a user
app.delete('/users/:id', (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            message: 'Invalid user ID'
        });
    }

    const userIndex = users.findIndex(user => user.id === id);

    if (userIndex === -1) {
        return res.status(404).json({
            message: 'User not found'
        });
    }

    const deletedUser = users.splice(userIndex, 1)[0];

    res.status(200).json({
        message: 'User deleted successfully',
        data: deletedUser
    });
});

// Handle unknown routes
app.use((req, res) => {
    res.status(404).json({
        message: 'Route not found'
    });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
