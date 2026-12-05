
const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const path = require('path');

dotenv.config({ path: path.join(__dirname, '.env') });

const db = require('./config/db');

const app = express();

// ===============================
// MIDDLEWARE
// ===============================

app.use(cors({
    origin: [
        'http://localhost:5173',
        'http://127.0.0.1:5173'
    ],
    credentials: true
}));

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({
    extended: true,
    limit: '10mb'
}));

// ===============================
// DATABASE CONNECTION CHECK
// ===============================

const checkDatabase = async () => {
    try {
        const connection = await db.getConnection();

        console.log('MySQL Database Connected Successfully!');
        console.log(`Database: ${process.env.DB_NAME}`);

        connection.release();
        return true;

    } catch (error) {
        console.error('MySQL Connection Failed:', error.message);
        return false;
    }
};

// ===============================
// HEALTH CHECK API
// ===============================

app.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'ActiveCoreHerbs Backend API is Running!'
    });
});

// ===============================
// DATABASE STATUS API
// ===============================

app.get('/api/health', async (req, res) => {
    try {
        await db.query('SELECT 1');

        res.status(200).json({
            success: true,
            message: 'Backend and MySQL are Connected',
            database: process.env.DB_NAME
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Database Connection Failed',
            error: error.message
        });
    }
});

// ===============================
// API ROUTES
// Routes will be added here
// ===============================

// Authentication
// app.use('/api/auth', authRoutes);

// Users
// app.use('/api/users', userRoutes);

// Products
// app.use('/api/products', productRoutes);

// Categories
// app.use('/api/categories', categoryRoutes);

// Cart
// app.use('/api/cart', cartRoutes);

// Wishlist
// app.use('/api/wishlist', wishlistRoutes);

// Orders
// app.use('/api/orders', orderRoutes);

// Payments
// app.use('/api/payments', paymentRoutes);

// Addresses
// app.use('/api/addresses', addressRoutes);

// Contact
// app.use('/api/contact', contactRoutes);

// Admin
// app.use('/api/admin', adminRoutes);

// ===============================
// 404 HANDLER
// ===============================

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'API Route Not Found'
    });
});

// ===============================
// ERROR HANDLER
// ===============================

app.use((err, req, res, next) => {
    console.error('Server Error:', err);

    res.status(500).json({
        success: false,
        message: 'Internal Server Error',
        error: process.env.NODE_ENV === 'development'
            ? err.message
            : undefined
    });
});

// ===============================
// START SERVER
// ===============================

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    const connected = await checkDatabase();

    if (!connected) {
        console.error(
            'Server startup stopped because database is unavailable.'
        );
        process.exit(1);
    }

    app.listen(PORT, () => {
        console.log('=================================');
        console.log('ActiveCoreHerbs Backend Started');
        console.log(`Server: http://localhost:${PORT}`);
        console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
        console.log('=================================');
    });
};

startServer();
