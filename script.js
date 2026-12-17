
$(document).ready(function () {

    // Highlight the currently selected navigation page
    let currentPage = window.location.pathname.split("/").pop();

    $("nav a").each(function () {
        if ($(this).attr("href") === currentPage) {
            $(this).addClass("active");
        }
    });

    // Smooth hover effect for profile cards
    $(".feature-card").hover(
        function () {
            $(this).css("cursor", "pointer");
        },
        function () {
            $(this).css("cursor", "default");
        }
    );

    console.log("MySpace Portfolio Loaded Successfully!");
});
