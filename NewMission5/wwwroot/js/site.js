// Please see documentation at https://learn.microsoft.com/aspnet/core/client-side/bundling-and-minification
// for details on configuring this project to bundle and minify static web assets.

$(document).ready(function () {

    $("#calcBtn").on("click", function () {

        // Read values
        const hoursRaw = $("#hoursInput").val();
        const hours = parseFloat(hoursRaw);
        const rate = parseFloat($("#rateInput").val());

        // Validation: must be a real number and > 0
        if (isNaN(hours) || hours <= 0) {
            $("#hoursError").removeClass("d-none");
            $("#hoursInput").addClass("is-invalid");
            $("#totalOutput").val("");
            return;
        }

        // Clear error state
        $("#hoursError").addClass("d-none");
        $("#hoursInput").removeClass("is-invalid");

        // Calculate total
        const total = hours * rate;

        // Format to 2 decimals
        $("#totalOutput").val(total.toFixed(2));
    });

    // Optional: remove error when they type again
    $("#hoursInput").on("input", function () {
        $("#hoursError").addClass("d-none");
        $("#hoursInput").removeClass("is-invalid");
    });
});
