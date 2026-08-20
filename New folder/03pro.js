const clock = document.getElementById('clock');
// const clock = document.querySelector('#clock')

// set interval ko interval chhi hai vo continuous run hota rhenga 
setInterval(function () {
  let date = new Date();
  // console.log(date.toLocaleTimeString());
  clock.innerHTML = date.toLocaleTimeString();
}, 1000); // 1000 represent a second 

