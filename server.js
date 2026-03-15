const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const Quiz = require('./models/Quiz');

const app = express();
app.use(cors());
app.use(express.json());

// Kết nối MongoDB (Nhớ tạo file .env và thêm MONGO_URI của bạn vào)
// Ví dụ .env: MONGO_URI=mongodb+srv://user:pass@cluster.mongodb.net/quizdb
mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/quizdb')
    .then(() => console.log('Đã kết nối MongoDB'))
    .catch(err => console.error('Lỗi kết nối MongoDB:', err));

// --- API ROUTES ---

// 1. Lưu đề thi mới
app.post('/api/quiz/create', async (req, res) => {
    try {
        const { title, questions } = req.body;
        const newQuiz = new Quiz({ title, questions });
        const savedQuiz = await newQuiz.save();
        res.status(201).json({ success: true, quizId: savedQuiz._id });
    } catch (error) {
        res.status(500).json({ error: 'Lỗi khi lưu đề thi' });
    }
});

// 2. Lấy dữ liệu đề thi theo ID
app.get('/api/quiz/:id', async (req, res) => {
    try {
        const quiz = await Quiz.findById(req.params.id);
        if (!quiz) return res.status(404).json({ error: 'Không tìm thấy đề thi' });
        res.status(200).json(quiz);
    } catch (error) {
        res.status(500).json({ error: 'Lỗi server hoặc sai định dạng ID' });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server chạy tại http://localhost:${PORT}`));