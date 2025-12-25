document.addEventListener("DOMContentLoaded", function() {
    let profileName = sessionStorage.getItem("profileName");
    if (profileName) {
        document.getElementById("updatepName").textContent = profileName+1234;
        document.getElementById("updatepName").href="#";
        document.getElementById("updatepName").style.color="white";
    }
});

let total=0;
let count=0;
let itemlist=[];
function add(price,item){
  
    total = total + parseInt(price);
    count++;
    itemlist.push(item);
    document.getElementById("tot_item").innerText="Total Items Added is: "+ count;
    document.getElementById("final_prize").innerText="Total Price is:" + total +"₹";
    document.getElementById("list_items").innerText = "Items: " + itemlist.join("  |  ");
    
}

function checkout(){
    if(count===0){
        alert("Please Add an Item");
    }
    else{
        alert("Your Check-out Amount is:"+ total);
        alert("Thank You For Choosing Us!");
        window.location.href = "index5.html";  
    }
}




