const express = require('express');
const router = express.Router();
const Tow = require('../models/Tow'); // مدل یدک‌کش

// ثبت‌نام یدک‌کش
router.post('/signup', async (req, res) => {
  try {
    const tow = new Tow(req.body);
    await tow.save();
    res.status(201).json({ message: "ثبت‌نام موفق ✅" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "خطا در ثبت‌نام" });
  }
});

// ورود یدک‌کش
router.post('/login', async (req, res) => {
  try {
    const { nationalId, password } = req.body;
    const tow = await Tow.findOne({ nationalId });
    if (!tow) return res.status(400).json({ message: "کاربر یافت نشد" });

    if (tow.password !== password) return res.status(400).json({ message: "رمز عبور اشتباه است" });

    res.json({ message: "ورود موفق ✅", tow });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "خطا در ورود" });
  }
});
// بازیابی رمز عبور
// بازیابی رمز عبور
router.post('/forgot-password', async (req, res) => {
  try {
    const { nationalId, phone } = req.body;

    // جستجوی کاربر
    const tow = await Tow.findOne({ nationalId, phone });
    if (!tow) return res.status(400).json({ message: "کاربر با این مشخصات یافت نشد" });

    // تولید رمز عبور جدید ۸ کاراکتری
    const newPassword = Math.random().toString(36).slice(-8);

    // ذخیره رمز جدید
    tow.password = newPassword;
    await tow.save();

    // پاسخ به فرانت‌اند
    res.json({ message: `رمز جدید شما: ${newPassword}` });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "خطا در بازیابی رمز عبور" });
  }
});


module.exports = router;
