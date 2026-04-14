// Polyfill för Node v24 + TFJS
if (!require('util').isNullOrUndefined) {
    require('util').isNullOrUndefined = function(arg) {
        return arg === null || arg === undefined;
    };
}

const express = require('express');
const multer = require('multer');
const tf = require('@tensorflow/tfjs-node');
const mobilenet = require('@tensorflow-models/mobilenet');
// För performance.now()
const { performance } = require('perf_hooks');

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

let model = null;

// Ladda modellen en gång när servern startar
async function loadModel() {
    model = await mobilenet.load();
    console.log("MobileNet model is loaded in the backend!");
}
loadModel();

router.post('/classify', upload.single('image'), async (req, res) => {
    try {
        if (!req.file) {return res.status(400).send('No image');}

        const start = performance.now();

        // Konvertera bilden till en Tensor
        const imageTensor = tf.node.decodeImage(req.file.buffer, 3);

        // Kör klassificering
        const predictions = await model.classify(imageTensor);

        // Städa upp minnet
        imageTensor.dispose();

        const processingTime = performance.now() - start;

        res.json({
            type: 'classification',
            predictions: predictions,
            processingTimeMs: processingTime
        });
    } catch (error) {
        console.error(error);
        res.status(500).send('Backend error: ' + error.message);
    }
});

module.exports = router;
