document.addEventListener('DOMContentLoaded', () => {
    const textInput = document.getElementById('textInput');
    const charCount = document.getElementById('charCount');
    const wordCount = document.getElementById('wordCount');
    const sentenceCount = document.getElementById('sentenceCount');

    // Load saved text from local storage
    const savedText = localStorage.getItem('text');
    if (savedText) {
        textInput.value = savedText;
        updateCounts();
    }

    // Update counts on input
    textInput.addEventListener('input', () => {
        updateCounts();
        saveText();
    });

    // Function to update counts
    function updateCounts() {
        const text = textInput.value;

        // Character count
        charCount.textContent = text.length;

        // Word count
        const words = text.split(/\s+/).filter(word => word.length > 0);
        wordCount.textContent = words.length;

        // Sentence count (simple approximation based on periods)
        const sentences = text.split('.').filter(sentence => sentence.length > 0);
        sentenceCount.textContent = sentences.length;
    }

    // Function to save text in local storage
    function saveText() {
        localStorage.setItem('text', textInput.value);
    }
});
