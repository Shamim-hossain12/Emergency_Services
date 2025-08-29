/******************************** Heart Button *************************************** */  
document.getElementById('heart')
 .addEventListener("click", function () {  
    const heartTitle = document.getElementById("heart-title");
      let number = parseInt(heartTitle.innerText);

      number++;

      heartTitle.innerText = number;
      heartTitle.style.display="block";
    });
document.getElementById('heart2')
 .addEventListener("click", function () {  
    const heartTitle = document.getElementById("heart-title");
      let number = parseInt(heartTitle.innerText);

      number++;

      heartTitle.innerText = number;
      heartTitle.style.display="block";
    });
document.getElementById('heart3')
 .addEventListener("click", function () {  
    const heartTitle = document.getElementById("heart-title");
      let number = parseInt(heartTitle.innerText);

      number++;

      heartTitle.innerText = number;
      heartTitle.style.display="block";
    });
document.getElementById('heart4')
 .addEventListener("click", function () {  
    const heartTitle = document.getElementById("heart-title");
      let number = parseInt(heartTitle.innerText);

      number++;

      heartTitle.innerText = number;
      heartTitle.style.display="block";
    });
document.getElementById('heart5')
 .addEventListener("click", function () {  
    const heartTitle = document.getElementById("heart-title");
      let number = parseInt(heartTitle.innerText);

      number++;

      heartTitle.innerText = number;
      heartTitle.style.display="block";
    });
document.getElementById('heart6')
 .addEventListener("click", function () {  
    const heartTitle = document.getElementById("heart-title");
      let number = parseInt(heartTitle.innerText);

      number++;

      heartTitle.innerText = number;
      heartTitle.style.display="block";
    });
document.getElementById('heart7')
 .addEventListener("click", function () {  
    const heartTitle = document.getElementById("heart-title");
      let number = parseInt(heartTitle.innerText);

      number++;

      heartTitle.innerText = number;
      heartTitle.style.display="block";
    });
document.getElementById('heart8')
 .addEventListener("click", function () {  
    const heartTitle = document.getElementById("heart-title");
      let number = parseInt(heartTitle.innerText);

      number++;

      heartTitle.innerText = number;
      heartTitle.style.display="block";
    });
document.getElementById('heart9')
 .addEventListener("click", function () {  
    const heartTitle = document.getElementById("heart-title");
      let number = parseInt(heartTitle.innerText);

      number++;

      heartTitle.innerText = number;
      heartTitle.style.display="block";
    });



    /****************************************   Call Button     *********************************** */
    document.getElementById("call_button")
    .addEventListener('click',function(){ 
        const starSpan=document.getElementById('star-span');
        let decrissNumber=parseInt(starSpan.innerText);
        const nationalEmergency=document.getElementById('nation-emargency');
       
        decrissNumber = decrissNumber - 20;
        starSpan.innerText=decrissNumber;
        decrissNumber.innerText=nationalEmergency;
        for(let i = 0 ; i<=100;i++){
            if(decrissNumber<=19 && decrissNumber<0){
                alert("Your need 20 coin");
                break;
            }
            else{
                alert('National Emergency Number 999')
                break;
            }
        }
        let timeNew= new Date();
        let time= timeNew.toLocaleTimeString();
        const orginalTime = document.getElementById('time');
        orginalTime.innerText=time;
        orginalTime.style.margin='50px';
        starSpan.style.display="block";
        nationalEmergency.style.display="block";
    })
    document.getElementById("call_button1")
    .addEventListener('click',function(){ 
        const starSpan=document.getElementById('star-span');
        let decrissNumber=parseInt(starSpan.innerText);
        const nationalEmergency=document.getElementById('nation-emargency1');
       
        decrissNumber = decrissNumber - 20;
        starSpan.innerText=decrissNumber;
        decrissNumber.innerText=nationalEmergency;
        for(let i = 0 ; i<=100;i++){
            if(decrissNumber<=19 && decrissNumber<0){
                alert("Your need 20 coin");
                break;
            }
            else{
                alert('Police Helpline number 999')
                break;
            }
        }
        let timeNew= new Date();
        let time= timeNew.toLocaleTimeString();
        const orginalTime = document.getElementById('time1');
        orginalTime.innerText=time;
        starSpan.style.display="block";
        nationalEmergency.style.display="block";
    })
    document.getElementById("call_button2")
    .addEventListener('click',function(){ 
        const starSpan=document.getElementById('star-span');
        let decrissNumber=parseInt(starSpan.innerText);
        const nationalEmergency=document.getElementById('nation-emargency2');
       
        decrissNumber = decrissNumber - 20;
        starSpan.innerText=decrissNumber;
        decrissNumber.innerText=nationalEmergency;
        for(let i = 0 ; i<=100;i++){
            if(decrissNumber<=19 && decrissNumber<0){
                alert("Your need 20 coin");
                break;
            }
            else{
                alert('Fire service number 999')
                break;
            }
        }
        let timeNew= new Date();
        let time= timeNew.toLocaleTimeString();
        const orginalTime = document.getElementById('time2');
        orginalTime.innerText=time;
        starSpan.style.display="block";
        nationalEmergency.style.display="block";
    })
    document.getElementById("call_button3")
    .addEventListener('click',function(){ 
        const starSpan=document.getElementById('star-span');
        let decrissNumber=parseInt(starSpan.innerText);
        const nationalEmergency=document.getElementById('nation-emargency3');
       
        decrissNumber = decrissNumber - 20;
        starSpan.innerText=decrissNumber;
        decrissNumber.innerText=nationalEmergency;
        for(let i = 0 ; i<=100;i++){
            if(decrissNumber<=19 && decrissNumber<0){
                alert("Your need 20 coin");
                break;
            }
            else{
                alert('Ambulance Service 1994-999999')
                break;
            }
        }
        let timeNew= new Date();
        let time= timeNew.toLocaleTimeString();
        const orginalTime = document.getElementById('time3');
        orginalTime.innerText=time;
        starSpan.style.display="block";
        nationalEmergency.style.display="block";
    })
    document.getElementById("call_button4")
    .addEventListener('click',function(){ 
        const starSpan=document.getElementById('star-span');
        let decrissNumber=parseInt(starSpan.innerText);
        const nationalEmergency=document.getElementById('nation-emargency4');
       
        decrissNumber = decrissNumber - 20;
        starSpan.innerText=decrissNumber;
        decrissNumber.innerText=nationalEmergency;
        for(let i = 0 ; i<=100;i++){
            if(decrissNumber<=19 && decrissNumber<0){
                alert("Your need 20 coin");
                break;
            }
            else{
                alert('Women & Child Helpline number 109')
                break;
            }
        }
        let timeNew= new Date();
        let time= timeNew.toLocaleTimeString();
        const orginalTime = document.getElementById('time4');
        orginalTime.innerText=time;
        starSpan.style.display="block";
        nationalEmergency.style.display="block";
    })
    document.getElementById("call_button5")
    .addEventListener('click',function(){ 
        const starSpan=document.getElementById('star-span');
        let decrissNumber=parseInt(starSpan.innerText);
        const nationalEmergency=document.getElementById('nation-emargency5');
       
        decrissNumber = decrissNumber - 20;
        starSpan.innerText=decrissNumber;
        decrissNumber.innerText=nationalEmergency;
        for(let i = 0 ; i<=100;i++){
            if(decrissNumber<=19 && decrissNumber<0){
                alert("Your need 20 coin");
                break;
            }
            else{
                alert('Anti-Corruption Helpline number 106')
                break;
            }
        }
        let timeNew= new Date();
        let time= timeNew.toLocaleTimeString();
        const orginalTime = document.getElementById('time5');
        orginalTime.innerText=time;
        starSpan.style.display="block";
        nationalEmergency.style.display="block";
    })
    document.getElementById("call_button6")
    .addEventListener('click',function(){ 
        const starSpan=document.getElementById('star-span');
        let decrissNumber=parseInt(starSpan.innerText);
        const nationalEmergency=document.getElementById('nation-emargency6');
       
        decrissNumber = decrissNumber - 20;
        starSpan.innerText=decrissNumber;
        decrissNumber.innerText=nationalEmergency;
        for(let i = 0 ; i<=100;i++){
            if(decrissNumber<=19 && decrissNumber<0){
                alert("Your need 20 coin");
                break;
            }
            else{
                alert('Electricity Helpline number 16216')
                break;
            }
        }
        let timeNew= new Date();
        let time= timeNew.toLocaleTimeString();
        const orginalTime = document.getElementById('time6');
        orginalTime.innerText=time;
        starSpan.style.display="block";
        nationalEmergency.style.display="block";
    })
    document.getElementById("call_button7")
    .addEventListener('click',function(){ 
        const starSpan=document.getElementById('star-span');
        let decrissNumber=parseInt(starSpan.innerText);
        const nationalEmergency=document.getElementById('nation-emargency7');
       
        decrissNumber = decrissNumber - 20;
        starSpan.innerText=decrissNumber;
        decrissNumber.innerText=nationalEmergency;
        for(let i = 0 ; i<=100;i++){
            if(decrissNumber<=19 && decrissNumber<0){
                alert("Your need 20 coin");
                break;
            }
            else{
                alert('Brac Helpline number 16445')
                break;
            }
        }
        let timeNew= new Date();
        let time= timeNew.toLocaleTimeString();
        const orginalTime = document.getElementById('time7');
        orginalTime.innerText=time;
        starSpan.style.display="block";
        nationalEmergency.style.display="block";
    })
    document.getElementById("call_button8")
    .addEventListener('click',function(){ 
        const starSpan=document.getElementById('star-span');
        let decrissNumber=parseInt(starSpan.innerText);
        const nationalEmergency=document.getElementById('nation-emargency8');
       
        decrissNumber = decrissNumber - 20;
        starSpan.innerText=decrissNumber;
        decrissNumber.innerText=nationalEmergency;
        for(let i = 0 ; i<=100;i++){
            if(decrissNumber<=19 && decrissNumber<0){
                alert("Your need 20 coin");
                break;
            }
            else{
                alert('Bangladesh Railway Helpline number 163')
                break;
            }
        }
        let timeNew= new Date();
        let time= timeNew.toLocaleTimeString();
        const orginalTime = document.getElementById('time8');
        orginalTime.innerText=time;
        starSpan.style.display="block";
        nationalEmergency.style.display="block";
    })
    /********************************** Clear History Button ***************************** */
     document.getElementById('clear-button')
     .addEventListener('click',function(){
        const clearButton= document.getElementById('nation-emargency');
        const clearButton1= document.getElementById('nation-emargency1');
        const clearButton2= document.getElementById('nation-emargency2');
        const clearButton3= document.getElementById('nation-emargency3');
        const clearButton4= document.getElementById('nation-emargency4');
        const clearButton5= document.getElementById('nation-emargency5');
        const clearButton6= document.getElementById('nation-emargency6');
        const clearButton7= document.getElementById('nation-emargency7');
        const clearButton8= document.getElementById('nation-emargency8');
        clearButton.innerText=' ';
        clearButton1.innerText=' ';
        clearButton2.innerText=' ';
        clearButton3.innerText=' ';
        clearButton4.innerText=' ';
        clearButton5.innerText=' ';
        clearButton6.innerText=' ';
        clearButton7.innerText=' ';
        clearButton8.innerText=' ';
     })
     /****************************** Copy section ******************************** */
     document.getElementById('copy-button')
     .addEventListener('click',function(){
        const copyButton=document.getElementById('copy-span');
        let copyCount=copyButton.innerText;
        alert('Emergency number is copy 999 ');
        let copyItem= document.getElementById('copy').innerText;
        navigator.clipboard.writeText(copyItem);

        copyCount ++;
        copyButton.innerText=copyCount;
        copyButton.style.display='block';
        
     })
     document.getElementById('copy-button1')
     .addEventListener('click',function(){
        const copyButton=document.getElementById('copy-span');
        let copyCount=copyButton.innerText;
        alert('Police helpline number is cop 999');
         let copyItem= document.getElementById('copy1').innerText;
        navigator.clipboard.writeText(copyItem);
        copyCount ++;
        copyButton.innerText=copyCount;
        copyButton.style.display='block';
        
     })
     document.getElementById('copy-button2')
     .addEventListener('click',function(){
        const copyButton=document.getElementById('copy-span');
        let copyCount=copyButton.innerText;
        alert('Fire Service Number is copy 999');
        let copyItem= document.getElementById('copy2').innerText;
        navigator.clipboard.writeText(copyItem);
        copyCount ++;
        copyButton.innerText=copyCount;
        copyButton.style.display='block';
        
     })
     document.getElementById('copy-button3')
     .addEventListener('click',function(){
        const copyButton=document.getElementById('copy-span');
        let copyCount=copyButton.innerText;
        alert('Ambulance Service number is copy 1994-999999');
        let copyItem= document.getElementById('copy3').innerText;
        navigator.clipboard.writeText(copyItem);
        copyCount ++;
        copyButton.innerText=copyCount;
        copyButton.style.display='block';
        
     })
     document.getElementById('copy-button4')
     .addEventListener('click',function(){
        const copyButton=document.getElementById('copy-span');
        let copyCount=copyButton.innerText;
        alert('Women & Child Helpline number is copy 109');
        let copyItem= document.getElementById('copy4').innerText;
        navigator.clipboard.writeText(copyItem);
        copyCount ++;
        copyButton.innerText=copyCount;
        copyButton.style.display='block';
        
     })
     document.getElementById('copy-button5')
     .addEventListener('click',function(){
        const copyButton=document.getElementById('copy-span');
        let copyCount=copyButton.innerText;
        alert('Anti-Corruption Helpline number is copy 106');
        let copyItem= document.getElementById('copy5').innerText;
        navigator.clipboard.writeText(copyItem);
        copyCount ++;
        copyButton.innerText=copyCount;
        copyButton.style.display='block';
        
     })
     document.getElementById('copy-button6')
     .addEventListener('click',function(){
        const copyButton=document.getElementById('copy-span');
        let copyCount=copyButton.innerText;
        alert('Electricity Helpline number is copy 16216');
        let copyItem= document.getElementById('copy6').innerText;
        navigator.clipboard.writeText(copyItem);
        copyCount ++;
        copyButton.innerText=copyCount;
        copyButton.style.display='block';
        
     })
     document.getElementById('copy-button7')
     .addEventListener('click',function(){
        const copyButton=document.getElementById('copy-span');
        let copyCount=copyButton.innerText;
        alert('Brac Helpline number is copy 16445');
        let copyItem= document.getElementById('copy7').innerText;
        navigator.clipboard.writeText(copyItem);
        copyCount ++;
        copyButton.innerText=copyCount;
        copyButton.style.display='block';
        
     })
     document.getElementById('copy-button8')
     .addEventListener('click',function(){
        const copyButton=document.getElementById('copy-span');
        let copyCount=copyButton.innerText;
        alert('Bangladesh Railway Helpline number is copy 163');
        let copyItem= document.getElementById('copy8').innerText;
        navigator.clipboard.writeText(copyItem);
        copyCount ++;
        copyButton.innerText=copyCount;
        copyButton.style.display='block';
        
     })
     