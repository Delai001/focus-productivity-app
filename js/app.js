let list = document.querySelector('.list');

let drop = document.querySelector('.nav_dropdown');

let exp = document.querySelector('.nav_experience');


list.addEventListener('click', function(event) {

   if(event.target.closest('.guides')){

   	event.preventDefault();

   	exp.classList.remove('active');

   	drop.classList.toggle('active')
   }

   if(event.target.closest('.experience')){
   	   	event.preventDefault();

   	   	drop.classList.remove('active')

   	   	exp.classList.toggle('active')
}
});





let tabButton = document.querySelectorAll('.tab_btn');
let tabContent = document.querySelectorAll('.tab_content');

tabButton.forEach(function(button, index){
	button.addEventListener('click', function(){
		tabButton.forEach(btn => btn.classList.remove('active'));
		tabContent.forEach(content => content.classList.remove('active'));

		button.classList.add('active');
		tabContent[index].classList.add('active');
	});
});






let experience_btn = document.querySelectorAll('.experience_btn');

let experience_content = document.querySelectorAll('.experience_content');

experience_btn.forEach(function(button, index){
		button.addEventListener('click', function(){

			experience_btn.forEach(btn =>{
				btn.classList.remove('active')
			})

		experience_content.forEach(content =>{
		content.classList.remove('active')
	})


	button.classList.add('active');

	experience_content[index].classList.add('active')

})
})


let author = document.querySelector('.author');

let over = document.querySelector('.overlay');

let modal  = document.querySelector('.modal')

let close = document.querySelector('.close')



author.addEventListener('click',function(){
	event.preventDefault();
	over.classList.add('active');
	modal.classList.add('active')

})


over.addEventListener('click', function(event){
	if(event.target.classList.contains('close')){

		modal.classList.remove('active')
		over.classList.remove('active')

	}
})



let track = document.querySelector('.format_track');
let dots = document.querySelectorAll('.dots');
let druk = document.querySelectorAll('.format_conteiner');
let sliderWindow = document.querySelector('.format_sliders'); 

let sum = 0;

function updateSlider(){
  

  track.style.transform = `translateX(-${sum * 100}%)`;   
  
 
  dots.forEach(d => d.classList.remove('active'));
  if(dots[sum]) dots[sum].classList.add('active');

  druk.forEach(s => s.classList.remove('active'));
  if(druk[sum]) druk[sum].classList.add('active');
}

dots.forEach(function(dot, index) {
  dot.addEventListener('click', function() {
    sum = index;
    updateSlider();
  });
});


document.addEventListener('resize', updateSlider);

  updateSlider();




let burger = document.querySelector('.burger');


let menu = document.querySelector('.menu');

let mob = document.querySelector('.mobile_nav')


burger.addEventListener('click', () =>{
  burger.classList.toggle('active');
  menu.classList.toggle('active')
  document.body.classList.toggle('lock')

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      menu.classList.remove('active')
      burger.classList.remove('active')
      document.body.classList.remove('lock')
    }
  })
})  

 function closeMenu(){
  menu.classList.remove('active')
  burger.classList.remove('active')
 }


 mob.addEventListener('click', function(event){ 
    if(event.target.classList.contains('a')){
        closeMenu();
      }
    }) 

