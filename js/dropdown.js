$(document).ready(function() {

    var speedDown = 200;
    var speedUp   = 150;

    $('li.has-sub').hover(
        function() {
            $(this).find('.submenu').stop(true, true).slideDown(speedDown);
        },
        function() {
            $(this).find('.submenu').stop(true, true).slideUp(speedUp);
        }
    );

});
