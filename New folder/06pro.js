//generate a random color ;
const randomcolour =function()
{
  const hex= '0123456789ABCDEF';
  let color ='#';
  for( let i=0;i<6;i++)
  {
    color +=hex[Math.floor(Math.random()*16)];
  }
  return color;
}

let interval_id;
const startChangingColor = function()
{  
   if(!interval_id){
     interval_id= setInterval(changebgColor,1000);
   }
   function changebgColor()
  {
    document.body.style.backgroundColor=randomcolour();
  }
  
}

 const stopChangingColor =function()
 {
   clearInterval(interval_id);
    interval_id=null;  // if you free the memory so you need to add strictcheck where you give reference;
 }
 



document.querySelector("#start").addEventListener( 'click',startChangingColor
);

document.querySelector("#stop").addEventListener( 'click',stopChangingColor
);