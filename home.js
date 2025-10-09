
let openmenu=document.getElementById("open")
let sidemenu=document.getElementById("sidemenu")
            let closemenu=document.getElementById("close")
            let removemenu=document.getElementById("removemenu")
            openmenu.addEventListener("click",()=>{
                sidemenu.style.display = "block"
            })
            closemenu.addEventListener("click",()=>{
               sidemenu.style.display = "none"
            })
            removemenu.addEventListener("click",()=>{
               sidemenu.style.display = "none"
            })

const testimonial =[{review :"“The structured lessons and constant encouragement truly helped me build strong confidence in both practice sessions and stage performance.”"
   , image : "images/profile image.png", name:"Meena" , studentRole:"Piano Student"},
{review :"“I never thought I could play beautiful songs so quickly and easily. The supportive teachers here are absolutely amazing and inspiring.”"
   , image : "images/t-2.jpg", name:"Ravi" , studentRole:"Guitar Student"},
{review :"“My son absolutely loves the exciting drum classes, and the frequent stage performances truly gave him confidence like never experienced before.”"
   , image : "images/t-3.jpg", name:"Arjun Parent" , studentRole:"drum Student"}]
   index=0
   let testimonialReview = document.getElementById("testimonialReview");
   let testimonialProfileImg=document.getElementById("testimonialProfileImg");
   let StudentName=document.getElementById("StudentName");
   let StudentRole =document.getElementById("StudentRole");
   let leftArrow=document.getElementById("leftArrow");
   let rightArrow=document.getElementById("rightArrow");

   let interval= setInterval(()=>{
      index=(index+1)%testimonial.length
      testimonialReview.textContent=testimonial[index].review
      testimonialProfileImg.src=testimonial[index].image
      StudentName.textContent=testimonial[index].name
      StudentRole.textContent=testimonial[index].studentRole
   },5000)
   
   leftArrow.addEventListener("click", ()=>{
       index=(index-1+ testimonial.length)%testimonial.length
      testimonialReview.textContent=testimonial[index].review
      testimonialProfileImg.src=testimonial[index].image
      StudentName.textContent=testimonial[index].name
      StudentRole.textContent=testimonial[index].studentRole
      clearInterval(interval)
   })
   rightArrow.addEventListener("click", ()=>{
       index=(index+1)%testimonial.length
      testimonialReview.textContent=testimonial[index].review
      testimonialProfileImg.src=testimonial[index].image
      StudentName.textContent=testimonial[index].name
      StudentRole.textContent=testimonial[index].studentRole
      clearInterval(interval)
   })