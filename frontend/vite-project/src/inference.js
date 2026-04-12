import * as mobilenet from "@tensorflow-models/mobilenet";
import "@tensorflow/tfjs";


let model = null;

export const handleFrontendTest = async (setResults) => {

  try {

    const imgElement = document.getElementById("preview-img");
    const start = performance.now();

    if (!model) {
      console.log("Upload model for the first time...");
      model = await mobilenet.load();
    }

    const predictions = await model.classify(imgElement);
    const time = performance.now() - start;

    console.log("Frontend answer: ", predictions);
    console.log("Frontend time (ms):", time.toFixed(2));

    setResults((prev) => ({
      ...prev,
      frontend: { predictions, time },
    }));

  } catch (error) {
    console.error("Frontend Error:", error);
  }
};
