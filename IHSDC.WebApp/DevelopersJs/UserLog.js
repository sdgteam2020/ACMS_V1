
    $('.CloseLogpoup').on('click', function (e) {
        let modal = document.getElementById("UserLog");
    modal.style.display = "none";
        });

    $(document).ready(function () {
        $('#dataTable').DataTable({
            paging: true, // Enable pagination
            info: true, // Show table information
            "lengthMenu": [5, 10, 25, 50], // Customize the number of rows per page
            "pageLength": 5 // Set the initial number of rows per page
        });
        });

    function PrintDiv() {
        let divToPrint = document.getElementById('UserLog');
    let popupWin = window.open('', '_blank', 'top=100,width=900,height=500,location=no');
    popupWin.document.open();
    let table_style = document.getElementById("table_style").innerHTML;
    popupWin.document.write('<style type="text/css">');
        popupWin.document.write(table_style);
        popupWin.document.write('</style>')
    popupWin.document.title = 'MonthWiseUsersLog';
    popupWin.document.write('<html><body onload="window.print()">' + divToPrint.innerHTML + '<div class="watermark-text">' + '@(ViewBag.ipadd)' + "" + '</html>');
        popupWin.document.close();
    }

$(document).on("change", ".validatelog", function () {
    debugger;
    CheckToDate(this);

});

function CheckToDate(obj) {
    debugger;
    let FromDate = $("#LogFromDate").val();
    let ToDate = $(obj).val();

    if (FromDate === "") {
        swal("Please select From Date first.", "", "warning");
        $(obj).val("");
        return false;
    }

    if (ToDate === "") {
        return false;
    }

    let F = new Date(FromDate);
    let T = new Date(ToDate);

    if (T < F) {

        swal(
            "To Date cannot be greater than From Date.",
            "",
            "warning"
        );

        $(obj).val("");
        return false;
    }

    return true;
}