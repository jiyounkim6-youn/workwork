/* js/hmenu.js */
$(function () {
  var $btnOpen   = $('.hm');            
  var $panel     = $('nav.menu');       
  var $btnClose  = $panel.find('.cross');
  var $backdrop  = $('.modal_back');  
  var $body      = $('body');
  var panelW     = null;               
  var animMs     = 200;
  var lastFocus  = null;
  
  


  function computeWidth(){
  
    panelW = Math.min(320, Math.floor(window.innerWidth * 0.86));
  }
  computeWidth();


  $backdrop.css({
    position: 'fixed',
    top: 0, left: 0, right: 0, bottom: 0,
    background: '#000',
    zIndex: 1000,
    display: 'none'
  });

  $panel.css({
    position: 'fixed',
    top: 0,
    right: (-panelW) + 'px',
    width: panelW + 'px',
    height: '100vh',
    background: '#fff',
    zIndex: 1001,
    overflowY: 'auto',
    overflowX: 'visible',
    display: 'block',      
    boxShadow: '-2px 0 12px rgba(0,0,0,.15)'
  });


  $(window).on('resize.hmenu', function(){
    var isOpen = parseInt($panel.css('right'), 10) === 0;
    computeWidth();
    $panel.css('width', panelW + 'px');
    if(!isOpen){
      $panel.css('right', (-panelW) + 'px');
    }
  });


  function lockScroll(){ $body.css('overflow','hidden'); }
  function unlockScroll(){ $body.css('overflow',''); }

  function trapFocus(e){
    if(parseInt($panel.css('right'),10) !== 0) return;
    var $f = $panel.find('a,button,[tabindex]:not([tabindex="-1"])').filter(':visible');
    if($f.length === 0) return;
    var first = $f.first()[0], last = $f.last()[0];
    if(e.key === 'Tab' || e.keyCode === 9){
      if(e.shiftKey && document.activeElement === first){ e.preventDefault(); last.focus(); }
      else if(!e.shiftKey && document.activeElement === last){ e.preventDefault(); first.focus(); }
    }
  }

  function ensureOutsideCloseXFixed(){
  var $x = $('#menuCloseX');
  if(!$x.length){
    $x = $('<button id="menuCloseX" type="button" aria-label="메뉴 닫기" title="닫기">&times;</button>')
          .appendTo('body')
          .on('click', function(e){ e.preventDefault(); closeMenu(); });
  }
 
  $x.css({
    position: 'fixed',
    top: 12,                 
    width: 40, height: 40, lineHeight: '40px',
    textAlign: 'center',
    fontSize: 28, fontWeight: 700,
    color: '#fff',
    background: 'rgba(0,0,0,.7)',
    border: 0, borderRadius: 999,
    cursor: 'pointer',
    zIndex: 2001,            
    textIndent: 0,
    pointerEvents: 'auto',
    display: 'block'
  });


  var panelLeft = window.innerWidth - panelW;
  
  var xLeft = panelLeft - 8 - 40;
  $x.css('left', xLeft);

  return $x;
}

  function openMenu(){
    lastFocus = document.activeElement;
    $backdrop.stop(true,true).fadeIn(animMs);
    $panel.stop(true,true).animate({ right: 0 }, animMs, 'swing', function(){
      lockScroll();

      ensureOutsideCloseXFixed().show();
   
      var $first = $panel.find('a,button').filter(':visible').first();
      setTimeout(function(){ $first.focus(); }, 0);
      $(document).on('keydown.htrap', trapFocus);
    });
    
  }

  function closeMenu(){
    $(document).off('keydown.htrap', trapFocus);
    $panel.stop(true,true).animate({ right: -panelW }, animMs, 'swing', function(){
      unlockScroll();
      if(lastFocus) $(lastFocus).focus();
    });
    $backdrop.stop(true,true).fadeOut(animMs);
    $('#menuCloseX').hide();    
  }


  $btnOpen.on('click', function(e){ e.preventDefault(); openMenu(); });
  $btnClose.on('click', function(e){ e.preventDefault(); closeMenu(); });
  $backdrop.on('click', function(){ closeMenu(); });
  $(document).on('keydown', function(e){
    if((e.key && e.key === 'Escape') || e.keyCode === 27) closeMenu();
  });

  
  $('.mm > li > a').on('click', function(e){
    var $li = $(this).parent('li');
    var $sub = $li.children('.sub');
    if($sub.length){
      e.preventDefault();
      var opened = $li.hasClass('on');
 
      $li.siblings('.on').removeClass('on').children('.sub').stop(true,true).slideUp(180);
      if(opened){
        $li.removeClass('on'); $sub.stop(true,true).slideUp(180);
      }else{
        $li.addClass('on');   $sub.stop(true,true).slideDown(180);
      }
    }else{
     
      closeMenu();
    }
  });

  
  $btnOpen.one('click', function(){
    setTimeout(function(){
      console.log('[hmenu] panel right:', $panel.css('right'), 'backdrop visible?', $backdrop.is(':visible'));
    }, animMs + 20);
  });

  
});

