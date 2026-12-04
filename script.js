let products=[
    {name:"Fresh Milk",barcode:"6291001234567",quantity:2,expiry:"2026-11-29",icon:"🥛"},
    {name:"Strawberries",barcode:"5449000123456",quantity:1,expiry:"2026-11-25",icon:"🍓"},
    {name:"Cheddar Cheese",barcode:"8714100123456",quantity:1,expiry:"2026-12-02",icon:"🧀"},
    {name:"Eggs",barcode:"6290009876543",quantity:12,expiry:"2026-12-15",icon:"🥚"},
    {name:"Tomato Sauce",barcode:"8001234567890",quantity:3,expiry:"2027-02-25",icon:"🥫"}
];

if(localStorage.getItem("products")){
    products=JSON.parse(localStorage.getItem("products"));
}

let productList=document.getElementById("products");
let search=document.getElementById("search");
let nameInput=document.getElementById("name");
let barcode=document.getElementById("barcode");
let expiry=document.getElementById("expiry");
let quantity=document.getElementById("quantity");

function daysLeft(date){
    let today=new Date();
    today.setHours(0,0,0,0);
    let expiryDate=new Date(date+"T00:00:00");
    return Math.round((expiryDate-today)/86400000);
}

function displayProducts(){
    productList.innerHTML="";

    let soon=0;
    let expired=0;
    let fresh=0;

    for(let i=0;i<products.length;i++){
        let product=products[i];
        let days=daysLeft(product.expiry);
        let status="";
        let colour="";

        if(days<0){
            status="Expired";
            colour="bad";
            expired++;
        }
        else if(days<=7){
            status=days+" days left";
            colour="warn";
            soon++;
        }
        else{
            status=days+" days left";
            colour="ok";
            fresh++;
        }

        if(product.name.toLowerCase().includes(search.value.toLowerCase())||product.barcode.includes(search.value)){
            let item=document.createElement("div");
            item.className="product";

            item.innerHTML=`
                <div class="thumb"></div>
                <div class="details">
                    <strong></strong>
                    <small></small>
                    <small></small>
                </div>
                <div class="status">
                    <span class="badge ${colour}">${status}</span>
                    <small>${product.expiry}</small>
                </div>
            `;

            item.querySelector(".thumb").textContent=product.icon;
            item.querySelector("strong").textContent=product.name;
            item.querySelectorAll(".details small")[0].textContent="Barcode: "+product.barcode;
            item.querySelectorAll(".details small")[1].textContent="Quantity: "+product.quantity;

            productList.appendChild(item);
        }
    }

    let numbers=document.querySelectorAll(".number");

    numbers[0].textContent=products.length;
    numbers[1].textContent=soon;
    numbers[2].textContent=expired;
    numbers[3].textContent=fresh;

    document.querySelector(".panelhead small").textContent=products.length+" items";

    localStorage.setItem("products",JSON.stringify(products));
}

function addProduct(){
    if(nameInput.value.trim()===""||barcode.value.trim()===""||expiry.value===""||Number(quantity.value)<1){
        alert("Please fill in all the fields correctly");
        return;
    }

    let product={
        name:nameInput.value.trim(),
        barcode:barcode.value.trim(),
        expiry:expiry.value,
        quantity:Number(quantity.value),
        icon:"📦"
    };

    products.push(product);
    clearForm();
    displayProducts();
}

function clearForm(){
    nameInput.value="";
    barcode.value="";
    expiry.value="";
    quantity.value=1;
}

function scanBarcode(){
    let code=prompt("Enter the product barcode:");

    if(code){
        barcode.value=code;

        for(let i=0;i<products.length;i++){
            if(products[i].barcode===code){
                nameInput.value=products[i].name;
                break;
            }
        }

        nameInput.focus();
    }
}

document.getElementById("add").addEventListener("click",addProduct);
document.getElementById("clear").addEventListener("click",clearForm);

search.addEventListener("input",displayProducts);

document.querySelector(".scan").addEventListener("click",scanBarcode);
document.querySelector(".barcodebox button").addEventListener("click",scanBarcode);

displayProducts();