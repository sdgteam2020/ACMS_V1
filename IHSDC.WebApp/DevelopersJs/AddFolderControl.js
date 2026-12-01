

$(document).ready(function () {
    $("#folderConForm").on("submit", async function (e) {
        debugger;
        e.preventDefault();
        let $form = $("#folderConForm");
        if (!$form.valid()) {

            return false;
        }
    let selectedUsers = $("#ddlUsers").val();
    let users = selectedUsers ? selectedUsers.join(",") : "";

    const payload = {
        Users: users,
        PolicyId: $("#PolicyId").val(),
        FolderControlId: $("#FolderControlId").val() || ""
    };

    let jsonData = JSON.stringify(payload);

    let encrypted = encryptPayloadData(jsonData);

    let id = $("#id").val();

    // Get Add / Update directly from clicked button
        let buttonName = $(".saveAddFolderControlConfirm").val() || "";

  
    swal({
        title: "Are you sure?",
        text: "",
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#DD6B55",
        confirmButtonText: buttonName === "Add" ? "Yes, Add" : "Yes, Update",
        cancelButtonText: "Cancel",
        closeOnConfirm: false,
        closeOnCancel: true
    },
        function (isConfirm) {

            if (isConfirm) {

              
                $.ajax({
                    url: '/Master/AddFolderControl',
                    type: 'POST',
                    dataType: "json",
                    data: {
                        Request: encrypted,
                    
                        btnval: buttonName,

                       
                        __RequestVerificationToken:
                            $('input[name="__RequestVerificationToken"]').val()
                    },

                    success: function (response) {

                        // ALREADY EXISTS
                        if (response.isExist === true) {

                            swal({
                                title: "Already Exists!",
                                text: response.message || "Folder control already exists.",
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

                            $("#FolderNameValidation")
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
                        swal({
                            title: "",
                            text: response.message,                
                            type: "success",
                            confirmButtonColor: "#DD6B55",
                            confirmButtonText: "OK",
                            closeOnConfirm: true
                        },
                            function () {

                              
                                window.location.href = '/Master/AddFolderControl';

                            });
                    },

                    error: function (xhr) {

                        console.log("Status:", xhr.status);
                        console.log("Response:", xhr.responseText);

                        swal({
                            title: "Update Failed!",
                            text: xhr.responseText || "",
                            type: "error",
                            confirmButtonColor: "#DD6B55"
                        });
                    }
                });
            }
        });
    });
});


    $(document).ready(function () {
        $('.optselected').prop('disabled', true);
    $('#PolicyId').select2({
        allowClear: false
                });
    $('.dropdownsearch').select2();
    function removeSelectedValue() {
        $('#mySelect2').val(null).trigger('change');
                }
    $(".select2-search__field").on('keydown', function (e) {
                    if (e.which === 8 && !e.target.value.length) {
        e.stopImmediatePropagation();
    e.preventDefault();
                    }
                });

    $("#removeSelectedValueButton").click(function () {
        removeSelectedValue();
                });
            });

$(function () {
   
        $('#ddlUsers').multiselect({
            includeSelectAllOption: true,
            selectAllValue: 'multiselect-all',
            enableFiltering: true,
            enableCaseInsensitiveFiltering: true,
            maxHeight: '300',
            buttonWidth: '230',
        });
            });

    $("#ddlUsers").change(function () {

                let selected = $("#ddlUsers option:selected");
    let Users = "";
    let arrSelected = [];
    selected.each(function () {
        arrSelected.push($(this).val());
    Users += $(this).val() + ",";
                });
    Users = Users.slice(0, -1);

    $('#Users').val(Users);
            });


