import menuArray from "/data.js"

const orderItems = document.getElementById("order-items")
const checkout = document.getElementById("checkout")
const popup = document.getElementById("popup-overlay")

let orders = []

document.addEventListener("click", e => {
    const btn = e.target
    let btnId = null
    let orderAction = ""

    if(btn.dataset.btnAdd){
        orderAction = "add"
        btnId = Number(btn.dataset.btnAdd)
    } else if (btn.dataset.btnRemove){
        orderAction = "remove"
        btnId = Number(btn.dataset.btnRemove)
    } else if(e.target === document.getElementById("popup-open-btn") || e.target === popup || e.target === document.getElementById("popup-close-btn")) {
        popup.classList.toggle("hidden")
        
    } 
    renderOrder(btnId, orderAction)
    
    if(e.target === document.getElementById("popup-pay-btn")){
        renderOrderFinish(document.getElementById("user-name").value)
    }

    
})

function renderOrderFinish(userName){
    userName = userName || "John"
    checkout.innerHTML = `
        <p class="thanks-message">Thanks, ${userName}! Your order is on its way!</p>
    `
    orders = []
    popup.classList.toggle("hidden")
    console.log("here")
}

function getOrders(orders){
    const intro = `
        <h3>Your order</h3>
        <div class="order-items"></div>
    `

   const orderList = orders.map(order => {
        return `
            <div class="order-details">
                <div class="order-description">
                    <h3 class="item-name">${order.name}</h3>
                    <button id="remove-btn" class="item-button-remove" data-btn-remove="${order.id}">Remove</button>
                </div>
                <p class="item-price" id="price-total">$${order.price * order.amount}</p>
            </div>
        `
    }).join("")

    const total = `
        <div class="total">
            <h3 class="item-name">Total price:</h3>
            <p class="item-price" id="price-total">$${orders.reduce((accumulator, currentValue) => accumulator + currentValue.price * currentValue.amount, 0 )}</p>
        </div>
        <button class="main-btn" id="popup-open-btn">Complete Order</button>
    `
    return intro + orderList + total
}

function addOrderItem(orderId){
    const orderElement = menuArray.filter(menuItem => menuItem.id === orderId)[0]
    const {name, id, price} = orderElement
    
    const isInOrders = orders.filter(order => order.id === id)[0] ? true : false

    if(!isInOrders) {
        orders.push({id: id, name: name, price: price, amount: 1})
    } else {
        const order = orders.filter(order => order.id === id)[0]
        order.amount++
    }
}

function removeOrderItem(orderId){
    const orderElement = orders.filter((order) => order.id === orderId)[0]
    const isTheLastOne = orderElement.amount === 1 ? true : false

    isTheLastOne ? deleteOrderItem() : orderElement.amount--
    console.log(orderElement)

    function deleteOrderItem(){
        orders = orders.filter(order => order.id !== orderId)
    }
}

function displayOrders(){
    const ordersElement = document.querySelector(".orders")
    orders.length ? ordersElement.classList.remove("hidden") : ordersElement.classList.add("hidden")
}


function renderOrder(btnId, action){
    if (action === "add"){
        addOrderItem(btnId)
    } else if(action === "remove") {
        console.log(btnId)
        removeOrderItem(btnId)
    }
    
    checkout.innerHTML = getOrders(orders)
    displayOrders()
}




function getMenyItems(arrItems) {
    return arrItems.map(arrItem => {
        return `
            <div class="order-item">
                <div class="item-image">${arrItem.emoji}</div>
                <div class="item-content">
                    <h3 class="item-name">${arrItem.name}</h3>
                    <p class="item-description">${arrItem.ingredients.join(", ")}</p>
                    <p class="item-price">${arrItem.price}</p>
                </div>
                <button class="item-button-add" data-btn-add="${arrItem.id}">+</button>
            </div>
        `
    }).join("")
}

function render() {
    orderItems.innerHTML = getMenyItems(menuArray)
}

render()

