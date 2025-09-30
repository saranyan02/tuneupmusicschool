count=1
let editrow=null;
function submit(){
   let fullName =document.getElementById("name").value.trim()
   let gender=document.querySelector('input[name="Gender"]:checked').value
   let age=document.getElementById("age").value.trim()
   let contactNo=document.getElementById("number").value.trim()
   let email=document.getElementById("email").value.trim()
   let address=document.getElementById("address").value.trim()
   let selectCourse=document.getElementById("course")
   let course = selectCourse.options[selectCourse.selectedIndex].value
   let selectLevel=document.getElementById("courseLevel")
   let level = selectLevel.options[selectLevel.selectedIndex].value
   // let selectTiming=document.getElementById("timing")
   // let timing=selectTiming.options[selectTiming.selectedIndex].value
   // let selectReferral=document.getElementById("referralSource")
   // let referral=selectReferral.options[selectReferral.selectedIndex].value
   let tr = document.createElement("tr")
   let td1 = document.createElement("td")
   let td2 = document.createElement("td")
   let td3 = document.createElement("td")
   let td4 = document.createElement("td")
   let td5 = document.createElement("td")
   let td6 = document.createElement("td")
   let td7 = document.createElement("td")
   let td8 = document.createElement("td")
   let td9 = document.createElement("td")
   // let td10 = document.createElement("td")
   // let td11 = document.createElement("td")
   let td12 = document.createElement("td")
   let editbtn=document.createElement("button")
   editbtn.textContent= " Edit"
   editbtn.className="bi bi-pencil-square editbtn"
   editbtn.onclick=function(){
      document.getElementById("name").value=td2.textContent;
      document.getElementById("age").value=td4.textContent;
      document.getElementById("number").value=td5.textContent;
      document.getElementById("email").value=td6.textContent;
      document.getElementById("address").value=td7.textContent;
      document.getElementById("course").value=td8.textContent;
      document.getElementById("courseLevel").value=td9.textContent;
      // document.getElementById("timing").value=td10.textContent;
      // document.getElementById("referralSource").value=td11.textContent;
      document.querySelector(`input[name="Gender"][value="${td3.textContent}"]`).checked = true;
      document.getElementById("submitbtn").textContent="Update"
      editrow=tr;
   }
   if(editrow){
      let tds=editrow.querySelectorAll("td")
      document.getElementById("submitbtn").textContent="Submit"
      tds[1].textContent=fullName
      tds[2].textContent=gender
      tds[3].textContent=age
      tds[4].textContent=contactNo
      tds[5].textContent=email
      tds[6].textContent=address
      tds[7].textContent=course
      tds[8].textContent=level
      // tds[9].textContent=timing
      // tds[10].textContent=referral
      editrow=null;
      empty();
      return;
   }
   let td13 = document.createElement("td")
   let deletebtn=document.createElement("button")
   deletebtn.textContent= " Delete"
   deletebtn.className="bi bi-trash delbtn"
   deletebtn.onclick=function(){
      tr.remove()
   }
   td1.textContent=count++;
   td2.textContent=fullName
   td3.textContent=gender
   td4.textContent=age
   td5.textContent=contactNo
   td6.textContent=email
   td7.textContent=address
   td8.textContent=course
   td9.textContent=level
   // td10.textContent=timing
   // td11.textContent=referral
   
   td12.appendChild(editbtn)
   td13.appendChild(deletebtn)
   tr.append(td1,td2,td3,td4,td5,td6,td7,td8,td9,td12,td13)
   document.getElementById("tablebody").appendChild(tr)
    let nodata=document.getElementById("nodata")
   nodata.style.display="none"
   empty();
      
}
function empty(){
      document.getElementById("name").value="" 
      document.querySelectorAll("input[name='Gender']").forEach(clro => clro.checked = false);
      document.getElementById("age").value=""
      document.getElementById("number").value=""
      document.getElementById("email").value=""
      document.getElementById("address").value=""
      document.getElementById("course").selectedIndex=0
      document.getElementById("courseLevel").selectedIndex=0
      // document.getElementById("timing").selectedIndex=0
      // document.getElementById("referralSource").selectedIndex=0
}

