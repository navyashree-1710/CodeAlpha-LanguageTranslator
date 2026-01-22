function translateText() {
    const text = document.getElementById("inputText").value;
    const source = document.getElementById("sourceLang").value;
    const target = document.getElementById("targetLang").value;

    if (text.trim() === "") {
        alert("Please enter text");
        return;
    }

    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${source}|${target}`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            document.getElementById("outputText").value =
                data.responseData.translatedText;
        })
        .catch(error => {
            alert("Translation failed. Try again.");
            console.error(error);
        });
}