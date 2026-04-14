export default function ImagePreview({ image }) {
  if (!image) return null;

  return (
    <div className="preview">
      <img
        id="preview-img"
        src={URL.createObjectURL(image)}
        width="300"
        alt="preview"
      />
    </div>
  );
}
