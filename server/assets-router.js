import express from 'express';
const router = express.Router();
const imageRegex = /\/.+\.(svg|png|jpg|png|jpeg)$/;
const videoRegex = /\/.+\.(mp4|ogv)$/
router.get(imageRegex, (req, res) => {
const filePath = req.path;
res.redirect(303, `http://https://myportfolio-lkns.onrender.com/src${filePath}`);
});
router.get(videoRegex, (req, res) => {
const filePath = req.path;
res.redirect(303, `https://myportfolio-lkns.onrender.com/src${filePath}`);
});
export default router;