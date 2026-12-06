(function(){
 'use strict';
 var header=document.querySelector('.preview-sticky-header');
 var hero=document.getElementById('экран-1');
 var primary=hero.querySelector('.первый-экран__действие .кнопка--главная');
 function fit(){
  document.documentElement.style.setProperty('--preview-header-height',Math.ceil(header.getBoundingClientRect().height)+'px');
  if(innerWidth>=900){hero.style.removeProperty('--preview-arch-height');return;}
  var available=Math.min(innerHeight,visualViewport?visualViewport.height:innerHeight);
  var minimum=Math.min(168,Math.max(96,Math.round(available*.24)));
  hero.style.setProperty('--preview-arch-min-height',minimum+'px');
  var height=Math.max(minimum,Math.min(420,Math.round(available*.46)));
  hero.style.setProperty('--preview-arch-height',height+'px');
  var action=hero.querySelector('.первый-экран__действие');
  var overflow=action.getBoundingClientRect().bottom-(available-16);
  if(overflow>0)hero.style.setProperty('--preview-arch-height',Math.max(minimum,height-Math.ceil(overflow))+'px');
 }
 function schedule(){requestAnimationFrame(fit);}
 addEventListener('resize',schedule);addEventListener('load',schedule);
 if(visualViewport)visualViewport.addEventListener('resize',schedule);
 if(document.fonts)document.fonts.ready.then(schedule);
 new ResizeObserver(schedule).observe(header);schedule();
 var frame=hero.querySelector('.первый-экран__картинка'),video=frame.querySelector('video');
 if(!video)return;
 var controls=document.createElement('div');controls.className='preview-media-controls';controls.setAttribute('role','group');controls.setAttribute('aria-label','Управление видео');
 var sound=frame.querySelector('.звук-арки');if(sound)controls.appendChild(sound);
 var pause=document.createElement('button');pause.type='button';pause.className='preview-pause';
 pause.innerHTML='<svg class="pause" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h4v16H6zm8 0h4v16h-4z"/></svg><svg class="play" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3v18l15-9z"/></svg>';
 function sync(){pause.setAttribute('aria-pressed',String(video.paused));pause.setAttribute('aria-label',video.paused?'Продолжить видео':'Приостановить видео');}
 pause.addEventListener('click',function(){if(video.paused){var playing=video.play();if(playing&&playing.catch)playing.catch(sync);}else video.pause();sync();});
 video.addEventListener('play',sync);video.addEventListener('pause',sync);
 controls.appendChild(pause);frame.appendChild(controls);sync();
})();
