
    document.getElementById("pdfLink").addEventListener("click", function (event) {
        event.preventDefault();
    showPdf();
        });

function showPdf() {

            let pdfURL = '/Home/HelpPdf';
    let pdfContainer = document.getElementById("pdfContainer");

    pdfjsLib.getDocument(pdfURL).promise.then(function (pdfDoc) {
                let pageNum = 1;
    pdfDoc.getPage(pageNum).then(function (page) {
                    let canvas = document.createElement("canvas");
    let context = canvas.getContext("2d");
    let viewport = page.getViewport({scale: 1.5 });

    canvas.height = viewport.height;
    canvas.width = viewport.width;

    let renderContext = {
        canvasContext: context,
    viewport: viewport,
                    };

    pdfContainer.innerHTML = "";
    pdfContainer.appendChild(canvas);
    page.render(renderContext);
                });
            });
        }
