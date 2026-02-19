/*
console.log("The program started")
let value = 10;
if(value == 10){
    console.log(value);
}
console.log("The program Ended")

console.log("Start")
setTimeout(()=>{
    console.log("Middle")
}, 1000)
console.log("End")
*/

async function getUser() {
    return new Promise(resolve => {
        setTimeout(() => {
            console.log("User obtained");
            resolve({ id: 1, nombre: "Memo" });
        }, 3000);
    });
}

async function getOrders(users) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                console.log("Users Orders obtained");
                if (users.name == "Memo"){
                    reject(new Error("Al therian no"));
                }else{
                resolve([
                    { name: "Laptop", price: 1000 },
                    { name: "Mouse", price: 50 }
                ]);
            }
            }, 2000);
        });
}

async function calculateTotal(orders) {
    let total = 0;
    return new Promise((resolve, reject) => {
        orders.forEach(product => {
            total += product.price;
        });;
        console.log("Total calculated");
        if(total < 1100){
            reject(new Error("comrpo muy poco"));
        }else{
            resolve(total);
        }
        
    });

}
/*
getUser()
    .then(user => getOrders(user))
    .then(orders => calculateTotal(orders))
    .then(total => console.log(`Total: ${total}`))
    .catch(error => console.error(error));
*/
    async function  StartProcess(){
        console.log("Started the process")
        try{
        let user = await getUser();
        let orders = await getOrders(user);
        let total = await calculateTotal(orders);
        console.log(total)
        }catch(Error){
            console.log("Pasaron cositas: ", Error)
        }finally{
            console.log("Ya acabe")
        }
    }
StartProcess();