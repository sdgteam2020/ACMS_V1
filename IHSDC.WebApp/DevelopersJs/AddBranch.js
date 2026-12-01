
    let messaget = '@ViewBag.ButtonName';

    $(".OrderbyId").off("click").click(function () {
        let orderby = $(this).closest("td").find(".BranchOrderbyId").html();
    updateorder(orderby);
    });
    function updateorder(orderby) {
        $.ajax({
            url: '/Master/BranchOrderby',
            type: 'POST',
            data: { "OrderbyId": orderby },
            success: function (result) {
                if (result == 0) {

                    swal("Successfully!", "Update Order Successfully", "success");
                    location.reload();
                }
            }
        });
}


$(document).ready(function () {
    $("#branchForm").on("submit", async function (e) {

        e.preventDefault();
        let $form = $("#branchForm");
        if (!$form.valid()) {

            return false;
        }
        let id = $("#id").val() || "";
        let btnval = $("#btnval").val();
        let buttonName = $(".saveAddBranchConfirm").val() || "";
        let BranchName = $("#BranchName").val();
        
    swal({
        title: "Please Confirm",
        text: "",
        type: "warning",
        showCancelButton: true,
        cancelButtonText: "Cancel",
        confirmButtonColor: "#DD6B55",
        confirmButtonText:
            buttonName === "Add"
                ? "Yes, Add"
                : "Yes, Update",
        closeOnCancel: true,
        closeOnConfirm: false
    }, function (isConfirm) {

        if (isConfirm) {

            $.ajax({
                url: '/Master/AddBranch',
                type: 'POST',
                dataType: "json",
                data: {
                    __RequestVerificationToken:
                        $('#branchForm input[name="__RequestVerificationToken"]').val(),

                    id: id,
                    BranchName: BranchName,
                  
                    btnval: btnval
                },

                success: function (response) {

                    // ALREADY EXISTS
                    if (response.isExist === true) {

                        swal({
                            title: "Already Exists!",
                            text: response.message || "Branch already exists.",
                            type: "warning",
                            confirmButtonColor: "#DD6B55",
                            confirmButtonText: "OK",
                            closeOnConfirm: true
                        });

                        return;
                    }

                    // SERVER-SIDE VALIDATION ERROR
                    if (response && response.success === false) {

                        let firstError = Object.values(response.errors || {})
                            .flat()[0] || response.message || "";

                        $("#BranchNameValidation")
                            .text(firstError)
                            .removeClass("d-none");

                        swal({
                            title: "Failed!",
                            text: response.message || "Validation failed.",
                            type: "error",
                            confirmButtonColor: "#DD6B55"
                        });

                        return;
                    }

                    // SUCCESS


                    swal({
                        title: "",
                        text: response.message,
                        type: "success",
                        confirmButtonColor: "#DD6B55",
                        confirmButtonText: "OK",
                        closeOnConfirm: true
                    }, function () {

                        window.location.href = '/master/AddBranch';



                    });

                },

                error: function (xhr, status, error) {

                    console.error("Status:", xhr.status);
                    console.error("Response:", xhr.responseText);
                    console.error("Error:", error);

                    swal({
                        title: "Request Failed!",
                        text: "HTTP Status: " + xhr.status,
                        type: "error",
                        confirmButtonColor: "#DD6B55"
                    });
                }
            });



        }

    });
    });
});



 