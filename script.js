
function loadModule(moduleName) {

    var xhr = new XMLHttpRequest();


    xhr.open("GET", moduleName + ".html", true);

    xhr.onreadystatechange = function() {
        if (xhr.readyState === 4 && xhr.status === 200) {
            document.getElementById("content").innerHTML = xhr.responseText;
        }
    };

    xhr.send();
}
