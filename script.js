
// Execute when the document is ready
$(document).ready(function() {

    // Fade in the content
    $(".hero-text").hide().fadeIn(1200);

    // Animate cards
    $(".card").hide().fadeIn(1000);

    // Active navigation link
    let currentPage = window.location.pathname.split("/").pop();

    if (currentPage === "") {
        currentPage = "index.html";
    }

    $("nav a").each(function() {

        if ($(this).attr("href") === currentPage) {
            $(this).addClass("active");
        }

    });

    // Card hover effect
    $(".card").hover(
        function() {
            $(this).css("transform", "translateY(-4px)");
        },
        function() {
            $(this).css("transform", "translateY(0)");
        }
    );

    // Skill hover effect
    $(".skill-box").hover(
        function() {
            $(this).css("transform", "scale(1.05)");
        },
        function() {
            $(this).css("transform", "scale(1)");
        }
    );

    // Welcome message
    console.log("Welcome to My Personal Website!");

});
