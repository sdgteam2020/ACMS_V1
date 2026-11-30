$(document).ready(function () {

    $("#rankForm").on("submit", function (e) {

        e.preventDefault();

        let $form = $("#rankForm");

        $("#RankNameValidation").text("").addClass("d-none");

        if (!$form.valid()) {
            return false;
        }

        let id = $("#id").val() || "";
        let btnval = $("#btnval").val();
        let RankName = $("#RankName").val();
        let RankAbbreviation = $("#RankAbbreviation").val();

        swal({
            title: "Please Confirm",
            text: "",
            type: "warning",
            showCancelButton: true,
            cancelButtonText: "Cancel",
            confirmButtonColor: "#DD6B55",
            confirmButtonText: btnval === "Add"
                ? "Yes, Add"
                : "Yes, Update",
            closeOnCancel: true,
            closeOnConfirm: false
        }, function (isConfirm) {

            if (!isConfirm) {
                return;
            }

            $.ajax({
                url: $form.attr("action"),
                type: "POST",
                dataType: "json",

                data: {
                    __RequestVerificationToken:
                        $('#rankForm input[name="__RequestVerificationToken"]').val(),

                    id: id,
                    RankName: RankName,
                    RankAbbreviation: RankAbbreviation,
                    btnval: btnval
                },

                success: function (response) {

                    // ALREADY EXISTS
                    if (response.isExist === true) {

                        swal({
                            title: "Already Exists!",
                            text: response.message || "Rank already exists.",
                            type: "warning",
                            confirmButtonColor: "#DD6B55",
                            confirmButtonText: "OK",
                            closeOnConfirm: true
                        });

                        return;
                    }

                    // SERVER-SIDE VALIDATION ERROR
                    if (response.success !== true) {

                        let firstError = Object.values(response.errors || {})[0]
                            || response.message
                            || "Validation failed.";

                        if (response.errors && response.errors.RankName) {

                            $("#RankNameValidation")
                                .text(response.errors.RankName)
                                .removeClass("d-none");
                        }

                        swal({
                            title: "Failed!",
                            text: firstError,
                            type: "error",
                            confirmButtonColor: "#DD6B55",
                            confirmButtonText: "OK"
                        });

                        return;
                    }

                    // SUCCESS
                    swal({
                        title: "Success!",
                        text: response.message,
                        type: "success",
                        confirmButtonColor: "#DD6B55",
                        confirmButtonText: "OK",
                        closeOnConfirm: true
                    }, function () {

                        window.location.href = response.redirectUrl;

                    });
                },

                error: function (xhr, status, error) {

                    console.error("Status:", xhr.status);
                    console.error("Error:", error);

                    swal({
                        title: "Request Failed!",
                        text: "Unable to process the request.",
                        type: "error",
                        confirmButtonColor: "#DD6B55"
                    });
                }
            });
        });
    });
});