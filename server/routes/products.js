const express = require('express');
const fs = require('fs');
const path = require('path');
const { randomUUID } = require('crypto');
const multer = require('multer');
const sharp = require('sharp');
const router = express.Router();
const Product = require('../models/product');
const Counter = require('../models/counter');
const verifyToken = require('../middleware/authMiddleware');

const productImageDir = path.join(__dirname, '../uploads/products');
const imageUpload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 5 * 1024 * 1024 },
});

function parseProductImage(req, res, next) {
    imageUpload.single('productImage')(req, res, (error) => {
        if (error) {
            const status = error instanceof multer.MulterError && error.code === 'LIMIT_FILE_SIZE' ? 413 : 400;
            return res.status(status).json({ error: error.message });
        }
        next();
    });
}

async function saveProductImage(file) {
    if (!file) return null;

    let imageBuffer;
    try {
        const image = sharp(file.buffer, { limitInputPixels: 25_000_000 });
        await image.metadata();
        imageBuffer = await image
            .rotate()
            .resize({ width: 1200, height: 1200, fit: 'inside', withoutEnlargement: true })
            .webp({ quality: 82 })
            .toBuffer();
    } catch (error) {
        const invalidImageError = new Error('Upload a valid image file in a format supported by the image processor');
        invalidImageError.code = 'INVALID_PRODUCT_IMAGE';
        throw invalidImageError;
    }

    const filename = `${randomUUID()}.webp`;
    await fs.promises.mkdir(productImageDir, { recursive: true });
    await fs.promises.writeFile(path.join(productImageDir, filename), imageBuffer);
    return `/uploads/products/${filename}`;
}

async function removeProductImage(imageUrl) {
    if (!imageUrl?.startsWith('/uploads/products/')) return;
    const filename = path.basename(imageUrl);
    try {
        await fs.promises.unlink(path.join(productImageDir, filename));
    } catch (error) {
        if (error.code !== 'ENOENT') {
            console.error('Product image cleanup error:', error);
        }
    }
}

function requireAdmin(req, res, next) {
    if (req.userType !== 'admin') {
        return res.status(403).json({ error: 'Access denied' });
    }
    next();
}

async function nextProductId() {
    const highestProduct = await Product.findOne()
        .sort({ productId: -1 })
        .select({ productId: 1 })
        .lean();
    const currentMaximum = highestProduct?.productId || 0;

    try {
        await Counter.updateOne(
            { _id: 'products' },
            { $setOnInsert: { sequence: currentMaximum } },
            { upsert: true }
        );
    } catch (error) {
        if (error.code !== 11000) throw error;
    }

    await Counter.updateOne(
        { _id: 'products' },
        { $max: { sequence: currentMaximum } }
    );
    const counter = await Counter.findOneAndUpdate(
        { _id: 'products' },
        { $inc: { sequence: 1 } },
        { new: true }
    );

    if (!counter) throw new Error('Unable to allocate a product ID');
    return counter.sequence;
}

router.post('/products', verifyToken, requireAdmin, parseProductImage, async (req, res) => {
    let imageUrl;
    try {
        const { productName, productDescription, productPrice, productQuantity } = req.body;
        if (!req.file) {
            return res.status(400).json({ error: 'A medicine image is required' });
        }
        if (!productName || !productDescription || productPrice === undefined || productQuantity === undefined) {
            return res.status(400).json({ error: 'All product details are required' });
        }

        imageUrl = await saveProductImage(req.file);
        const product = new Product({
            productId: await nextProductId(),
            productName,
            productDescription,
            productPrice,
            productQuantity,
            imageUrl,
        });
        await product.save();
        res.status(201).json({ message: 'Product created successfully', product });
    } catch (error) {
        if (imageUrl) await removeProductImage(imageUrl);
        if (error.code === 11000) {
            return res.status(409).json({ error: 'A product with that ID or name already exists' });
        }
        if (error.code === 'INVALID_PRODUCT_IMAGE') {
            return res.status(400).json({ error: error.message });
        }
        console.error('Product creation error:', error);
        res.status(500).json({ error: 'Product creation failed' });
    }
});
router.get("/products/:id",  async (req, res) => {
    try {
        const details = await Product.findOne({ productId: req.params.id }, { _id: 0 });
        if (!details) return res.status(404).json({ error: 'Product not found' });
        res.json(details);
    } catch (error) {
        console.error('Fetching product error:', error);
        res.status(500).json({ error: 'Failed to fetch product' });
    }
});


router.get('/products', async (req, res) => {
    try {
        const products = await Product.find({});
        res.status(200).json(products);
    } catch (error) {
        console.error('Fetching products error:', error);
        res.status(500).json({ error: 'Failed to fetch products' });
    }
});


router.put('/products/:id', verifyToken, requireAdmin, parseProductImage, async (req, res) => {
    let newImageUrl;
    let previousImageUrl;
    try {
        const product = await Product.findOne({ productId: req.params.id });
        if (!product) return res.status(404).json({ error: 'Product not found' });

        const { productName, productDescription, productPrice, productQuantity } = req.body;
        if (!productName || !productDescription || productPrice === undefined || productQuantity === undefined) {
            return res.status(400).json({ error: 'All product details are required' });
        }
        if (!product.imageUrl && !req.file) {
            return res.status(400).json({ error: 'A medicine image is required' });
        }
        previousImageUrl = product.imageUrl;
        if (req.file) {
            newImageUrl = await saveProductImage(req.file);
        }

        product.productName = productName;
        product.productDescription = productDescription;
        product.productPrice = productPrice;
        product.productQuantity = productQuantity;
        if (newImageUrl) product.imageUrl = newImageUrl;
        await product.save();

        if (newImageUrl) await removeProductImage(previousImageUrl);
        res.status(200).json({ message: 'Product updated successfully', product });
    } catch (error) {
        if (newImageUrl) await removeProductImage(newImageUrl);
        if (error.code === 11000) {
            return res.status(409).json({ error: 'A product with that ID or name already exists' });
        }
        if (error.code === 'INVALID_PRODUCT_IMAGE') {
            return res.status(400).json({ error: error.message });
        }
        console.error('Product update error:', error);
        res.status(500).json({ error: 'Product update failed' });
    }
});


router.delete('/products/:id', verifyToken, requireAdmin, async (req, res) => {
    try {
        const productId = req.params.id;
        const deletedProduct = await Product.findOneAndDelete({ productId });
        if (!deletedProduct) {
            return res.status(404).json({ error: 'Product not found' });
        }

        await removeProductImage(deletedProduct.imageUrl);
        res.status(200).json({ message: 'Product deleted successfully' });
    } catch (error) {
        console.error('Product deletion error:', error);
        res.status(500).json({ error: 'Product deletion failed' });
    }
});

module.exports = router;
