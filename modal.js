$(function(){

    function modalOn(){
        $(".modal_back").addClass("back_on");
        $('nav.menu').addClass('menu_on'); 
        // $("body").addClass("body_lock"); 
    };
    
    function modalOff(){
        $(".modal_back").removeClass("back_on");
        $('nav.menu').removeClass('menu_on');
        //  $("body").removeClass("body_lock");  
    };

    $(".hm").click(function(){
        modalOn();
    });
    $(".cross").click(function(){
        modalOff();
    });
    
});