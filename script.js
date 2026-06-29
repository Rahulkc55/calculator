document.addEventListener("DOMContentLoaded", () => {

    const display = document.getElementById("display");
    const buttons = document.querySelectorAll("button");
    const operators=["+","-","*","/","%","."];

    buttons.forEach(button => {

        button.addEventListener("click", () => {

            const value = button.innerText;

            if (value === "AC") {
                display.value = "";
            }
            else if (value === "←") {
                display.value = display.value.slice(0, -1);
            }
            else if(value==="=")
            {
                try {
                display.value=eval(display.value);
                }
                catch(error){
                    display.value="Error";
                }
            }
            else if (operators.includes(value)) {

                 const lastChar = display.value.slice(-1);

                     if (operators.includes(lastChar)) {
        // do nothing
                      } else {
                       display.value += value;
                     }
            }
            else if(value==="sin")
            {
                const num=Number(display.value);
                 const radians = num * Math.PI / 180;
                 display.value = Math.sin(radians);
            }
            else if(value==="cos")
            {
                const num=Number(display.value);
                 const radians = num * Math.PI / 180;
                 display.value = Math.cos(radians);
            }
            else if(value==="tan")
            {
                const num=Number(display.value);
                 const radians = num * Math.PI / 180;
                 display.value = Math.tan(radians);
            }
            else if(value==="log")
            {
                const num=Number(display.value);
                display.value=Math.log10(num);
            }
            else if(value==="e")
            {
                const num=Number(display.value);
                display.value=Math.exp(num);
            }
            else if(value==="!")
            {
                const num=Number(display.value);
                if(num<0||!Number.isInteger(num))
                {
                    display.value="Error";
                }
                else{
                let fact=1,i=1;
                for(i=2;i<=num;i++)
                {
                    fact*=i;
                }
                display.value=fact;
            }
            }
            else {
                display.value += value;
            }

        });

    });

    /*keybord events*/
    document.addEventListener("keydown",(event)=>{
            const key= event.key;

            if("0123456789+-*/.%".includes(key))
            {
               display.value+=key;
            }
            else if(key==="Enter")
            {
                try{
                    display.value=eval(display.value);
                }
                catch{
                    display.value="Error";
                }
            }
            else if(key==="Backspace")
            {
                    display.value=display.value.slice(0,-1);
            }
    });

});

