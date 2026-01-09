//1 - Question
// function regidster(duration) {
//     return new Promise((resolve, reject) => {
//         if(duration >= 3000){
//             reject("Error: registration took too long");
//             return;
//         }
//         else{
//             setTimeout(() => {
//                 console.log("Student registered");
//                 resolve("Done");
//             }, duration);
//         }
//     });
// }
// regidster(5000).then((message) => {
//     console.log(message);
// }).catch((err)=>{
//     console.log("Error")
// })
//2 - Question
// function placeOrder(){
//     let name =  document.getElementById("username").value
//     let  rstname = document.getElementById("restname").value
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             console.log("Order placed for "+ name + " at " + rstname);
//             resolve("order success");
//         }, 1000);
//     });
// }
// function ValidateOder(){
//     let orders = document.getElementById("orders").value
//     let orderList = orders.split(",")
//     return new Promise((resolve, reject) => {
//         if(orderList.length <2 ){
//             reject("No items in the order");
//             return;
//         }
//         else{
//             resolve("Order validated with " + orderList.length + " items");
//         }
//     });
// }
// function PrepareFood(){
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             console.log("Food is prepared");
//             resolve("Food is ready to serve");
//         }, 3000);
//     });
// }
// function assignDelivaryPartner(){
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             console.log("Delivery partner assigned");
//             resolve("Delivery partner assigned");
//         }, 1000);
//     });
// }
// function DeliverOrder(){
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             console.log("Delivery partner assigned: DP102")
//             console.log("Out of Delivery");
//             resolve("Order delivered successfully to Suhail");
//         }, 1000);
//     });
// }
// async function main(){
//     try{

//         let prom1 = await placeOrder()
//         let prom2 = await ValidateOder()
//         let prom3 = await PrepareFood()
//         let prom4 = await assignDelivaryPartner()
//         let prom5 = await DeliverOrder()

//         console.log(prom1);
//         console.log(prom2);
//         console.log(prom3);
//         console.log(prom4);
//         console.log(prom5)
//     }
//     catch(err){
//         console.log("Error occured process terminated")
//     }

// }
//3 - Question
// async function main(){
//     try{
//         let fdata = await fetch("https://jsonplaceholder.typicode.com/users");
//         let data = await fdata.json();
//         console.log(data)
//         let dom = "";
//         data.forEach((item) => {
//             dom+=`<tr>
//                     <td>${item.id}</td>
//                     <td>${item.name}</td>
//                     <td>${item.username}</td>
//                     <td>${item.email}</td>
//                     <td>${item.address.street}</td>
//                 </tr>`
//             console.log(item);
//         });
//         document.getElementById("userdata").innerHTML = dom;
//     }
//     catch(err){
//         console.log(err);
//     }
// }
//4 - Question

// async function main(){
//     try{
//         let city =  document.getElementById("city").value
//         let fdata = await fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=cc6ad2d8611d82b5dfe1b398fe3fc0f0&units=metric`);
//         let data = await fdata.json();
//         console.log(data.list)
//         // let dom = "";
//         //  dom += `
//         //     <p> Temperature : ${data.main.temp}</p>
//         //     <p> Feels like : ${data.main.feels_like}</p>
//         //     <p> temp_min : ${data.main.temp_min}</p>
//         //     <p> temp_max : ${data.main.temp_max}</p>
//         //     <p> pressure : ${data.main.pressure}</p>
//         // `
//         // document.getElementById("wheather").innerHTML = dom;

//     }
//     catch(err){
//         console.log(err);
//     }
// // }

//5 - Question
// let dayarray = [];
//     let temparray = [];
// let chart = null;
// function graphname(type, labels, data) {
//   const ctx = document.getElementById("myChart");
//   if (chart) {
//     chart.destroy();
//   }
//    chart = new Chart(ctx, {
//     type: type,
//     data: {
//       labels: labels,
//       datasets: [
//         {
//           label: "# of Votes",
//           data: data,
//           borderWidth: 1,
//         },
//       ],
//     },
//     options: {
//       scales: {
//         y: {
//           beginAtZero: true,
//         },
//       },
//     },
//   });
// }
// function lineChart() {
//   graphname("line", dayarray, temparray);
// }
//
// function pieChart() {
//   graphname("pie", dayarray, temparray);
// }
//
// async function main() {
//   try {
//     let city = document.getElementById("city").value;
//     let fdata = await fetch(
//       `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=cc6ad2d8611d82b5dfe1b398fe3fc0f0&units=metric`
//     );
//     let data = await fdata.json();
//     let newdata = data.list;
//
//     for (let i = 0; i < newdata.length; i += 8) {
//       let ele = newdata[i];
//       dayarray.push(ele.dt_txt.split(" ")[0]);
//       temparray.push(ele.main.temp);
//       console.log(ele);
//     }
//     graphname("bar", dayarray, temparray);
//   } catch (err) {
//     console.log(err);
//   }
// }
//6 - Question
async function main() {
  try {
    let username = document.getElementById("gitname").value;
    let repolist = document.getElementById("repolist");

    let fdata = await fetch(`https://api.github.com/users/${username}/repos `);
    let data = await fdata.json();
    console.log(data);
    let html = "";
    data.forEach((repo) => {
      console.log(repo.name);
      html += `
        <div class="repo">
          <h3>${repo.name}</h3>
          <p><b>Description:</b> ${repo.description || "No description"}</p>
          <p><b>Language:</b> ${repo.language || "Not specified"}</p>
          <a href="${repo.html_url}" target="_blank">View Repository</a>
        </div>
      `;
    });
    repolist.innerHTML = html;
    // for (let i = 0; i < newdata.length; i += 8) {
    //   let ele = newdata[i];
    //   dayarray.push(ele.dt_txt.split(" ")[0]);
    //   temparray.push(ele.main.temp);
    //   console.log(ele);
    // }
  } catch (err) {
    console.log(err);
  }
}
