(() => {
    "use strict";
    let b = document.getElementById('epk-data');
    for (const id of fileTags) {
        let e = document.createElement('script');
        e.id = id;
        e.type = 'application/octet-stream';
        if (fileSize[id]) e.setAttribute('data-size', fileSize[id]);
        if (fileRaws[id]) e.setAttribute('data-raw-size', fileRaws[id]);
        e.textContent = fileData[id];
        b.appendChild(e);
    }
})();