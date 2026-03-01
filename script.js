let filters = {
  brightness: { values: 100, max: 200, min: 0, unit: "%" },
  contrast: { values: 100, max: 200, min: 0, unit: "%" },
  saturation: { values: 100, max: 200, min: 0, unit: "%" },
  hueRotation: { values: 0, max: 360, min: 0, unit: "deg" },
  blur: { values: 0, max: 20, min: 0, unit: "px" },
  grayscale: { values: 0, max: 100, min: 0, unit: "%" },
  sepia: { values: 0, max: 100, min: 0, unit: "%" },
  invert: { values: 0, max: 100, min: 0, unit: "%" },
  opacity: { values: 100, max: 100, min: 0, unit: "%" },
};
const filtersContainer = document.querySelector(".filters");
const uploadImage = document.querySelector("#imageInput");
const placeholder = document.querySelector(".placeholder");
const canvas = document.querySelector("canvas");
const canvasCtx = canvas.getContext("2d");
const resetBtn = document.querySelector("#reset");
const downloadBtn = document.querySelector("#download");

let image = null;

function createFilterElement(name, values, min, max, unit) {
  const div = document.createElement("div");
  div.className = "filter";

  const label = document.createElement("label");
  label.setAttribute("for", name);
  label.innerText = name;

  const input = document.createElement("input");
  input.type = "range";
  input.id = name;
  input.min = min;
  input.max = max;
  input.value = values;

  div.appendChild(label);
  div.appendChild(input);
  filtersContainer.appendChild(div);

  input.addEventListener("input", () => {
    filters[name].values = input.value;
    applyFilters();
  });
  return div;
}

for (let keys in filters) {
  const filterData = filters[keys];

  const filter = createFilterElement(
    keys,
    filterData.values,
    filterData.min,
    filterData.max,
    filterData.unit,
  );
}

uploadImage.addEventListener("change", (event) => {
  placeholder.innerHTML = "";
  let file = event.target.files[0];
  canvas.style.display = "block";

  let img = new Image();
  img.src = URL.createObjectURL(file);

  image = img;
  img.onload = () => {
    canvas.width = img.width;
    canvas.height = img.height;
    canvasCtx.drawImage(img, 0, 0);
  };
});

function applyFilters() {
  if (!image) return;

  canvasCtx.clearRect(0, 0, canvas.width, canvas.height);

  const filtersString =
    `brightness(${filters.brightness.values}%) ` +
    `contrast(${filters.contrast.values}%) ` +
    `saturate(${filters.saturation.values}%) ` +
    `hue-rotate(${filters.hueRotation.values}deg) ` +
    `blur(${filters.blur.values}px) ` +
    `grayscale(${filters.grayscale.values}%) ` +
    `sepia(${filters.sepia.values}%) ` +
    `invert(${filters.invert.values}%)`;

  canvasCtx.filter = filtersString;
  canvasCtx.drawImage(image, 0, 0);
}

resetBtn.addEventListener("click", () => {
  // update values of global filters
  filters.brightness.values = 100;
  filters.contrast.values = 100;
  filters.saturation.values = 100;
  filters.hueRotation.values = 0;
  filters.blur.values = 0;
  filters.grayscale.values = 0;
  filters.sepia.values = 0;
  filters.invert.values = 0;
  filters.opacity.values = 100;

  // reset slider inputs to match filters values
  Object.keys(filters).forEach((key) => {
    const input = document.getElementById(key);
    if (input) input.value = filters[key].values;
  });

  applyFilters();
});

downloadBtn.addEventListener("click", () => {
  if (!image) return;   
  const link = document.createElement("a");
  link.download = "edited-image.png";
link.href = canvas.toDataURL();
  link.click();
})