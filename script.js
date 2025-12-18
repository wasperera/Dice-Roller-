const input = document.getElementById("myInput");
const button = document.getElementById("rollButton");
const result = document.getElementById("result");
const imgcontainer = document.getElementById("imgcontainer");

function RandomNum(){
    let num = Math.floor(Math.random() * 6 + 1);
    if(num==1){
        const image1 = new Image();
        image1.src = "./assets/d1.png";
        imgcontainer.appendChild(image1);
    
    }
    else if(num==2){
        const image2 = new Image();
        image2.src = "./assets/d2.png";
        imgcontainer.appendChild(image2);
        
    }
    else if(num==3){
        const image3 = new Image();
        image3.src = "./assets/d3.png";
        imgcontainer.appendChild(image3);
       
    }
    else if(num==4){
        const image4 = new Image();
        image4.src = "./assets/d4.png";
        imgcontainer.appendChild(image4);
       
    }
    else if(num==5){
        const image5 = new Image();
        image5.src = "./assets/d5.png";
        imgcontainer.appendChild(image5);
       
    }
    else if(num==6){
        const image6 = new Image();
        image6.src = "./assets/d6.png";
        imgcontainer.appendChild(image6);
        
    }
    
    
    return num;
}

button.onclick = function() {
    imgcontainer.innerHTML = '';
    if(input.value == 1) {
        let roll1 = RandomNum();
        result.textContent = `${roll1}`;
       

    }else if(input.value == 2) {
        let roll1 = RandomNum();
        let roll2 = RandomNum();
        result.textContent = `${roll1} , ${roll2}`;
    }else if(input.value == 3) {
        let roll1 = RandomNum();
        let roll2 = RandomNum();
        let roll3 = RandomNum();
        result.textContent = `${roll1} , ${roll2} , ${roll3}`;
    }else if(input.value == 4) {
        let roll1 = RandomNum();
        let roll2 = RandomNum();
        let roll3 = RandomNum();
        let roll4 = RandomNum();
        result.textContent = `${roll1} , ${roll2} , ${roll3} , ${roll4}`;
    }else if(input.value == 5) {
        let roll1 = RandomNum();
        let roll2 = RandomNum();
        let roll3 = RandomNum();
        let roll4 = RandomNum();
        let roll5 = RandomNum();
        result.textContent = `${roll1} , ${roll2} , ${roll3} , ${roll4} , ${roll5}  `;
    }else {
        let roll1 = RandomNum();
        let roll2 = RandomNum();
        let roll3 = RandomNum();
        let roll4 = RandomNum();
        let roll5 = RandomNum();
        let roll6 = RandomNum();
        result.textContent = `${roll1} , ${roll2} , ${roll3} , ${roll4} , ${roll5} , ${roll6}  `;
    }
}