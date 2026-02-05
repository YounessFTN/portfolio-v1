function changeLanguage() {
    var languageSelect = document.getElementById("language");
    var selectedLanguage = languageSelect.options[languageSelect.selectedIndex].value;

    if (selectedLanguage === "fr") {
        window.location.href = "index-fr.html";
    } else {
        window.location.href = "index.html";
    }
}