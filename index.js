// ...existing code...
let generateImageForm = document.querySelector('.my-form');
let formInput = document.getElementById('input-value');
let imageContainerText = document.getElementById('imageContainerText');
let imageGenerated = document.getElementById('generated-image');
let imageContainer = document.getElementById('images-visible');

function showMessage(msg) {
    imageContainerText.innerText = msg;
    imageContainer.style.display = "block";
}

async function fetchImages(category) {
    try {
        if (!category || !category.trim()) {
            showMessage("Input field can not be empty!");
            return;
        }

        showMessage("Generating image…");

        // TEST: use loremflickr as fallback to verify image loading works
        const url = `https://loremflickr.com/900/600/${encodeURIComponent(category)}?random=${Date.now()}`;

        imageGenerated.onload = () => {
            showMessage(`Below is your generated image for: "${category}"`);
            imageGenerated.alt = `Generated image for ${category}`;
        };

        imageGenerated.onerror = () => {
            showMessage("Unable to load image. Try a different prompt.");
            imageGenerated.alt = "Failed to load image";
        };

        imageGenerated.src = url;
        console.log("Requested image URL:", url);
    } catch (error) {
        console.error(error);
        showMessage("An error occurred. Check the console for details.");
    }
}

generateImageForm.addEventListener('submit', (e) => {
    e.preventDefault();
    let enteredText = formInput.value;
    fetchImages(enteredText);
});
// ...existing code...     