// Polyfill för Node v24 + TFJS

if (!require('util').isNullOrUndefined) {
  require('util').isNullOrUndefined = function(arg) {
    return arg === null || arg === undefined;
  };
}

const express = require('express');
const multer = require('multer');
const cors = require('cors');
const tf = require('@tensorflow/tfjs-node');
const mobilenet = require('@tensorflow-models/mobilenet');
// För performance.now()
const { performance } = require('perf_hooks');

const app = express();
app.use(cors());
const upload = multer({ storage: multer.memoryStorage() });

let model = null;

// Ladda modellen en gång när servern startar
async function loadModel() {
    model = await mobilenet.load();
    console.log("MobileNet model is loaded in the backend!");
}
loadModel();

app.post('/analyze/classify', upload.single('image'), async (req, res) => {
    try {
        if (!req.file) return res.status(400).send('No image');

        const start = performance.now();

        // Konvertera bilden till en Tensor
        const imageTensor = tf.node.decodeImage(req.file.buffer, 3);

        // Kör klassificering
        const predictions = await model.classify(imageTensor);

        // Städa upp minnet
        imageTensor.dispose();

        const duration = performance.now() - start;

        res.json({
            type: 'classification',
            predictions: predictions,
            processingTimeMs: duration // millisekunder med decimaler
        });

    } catch (error) {
        console.error(error);
        res.status(500).send('Backend error: ' + error.message);
    }
});

app.listen(3000, () => console.log('Backend is running at http://localhost:3000'));
