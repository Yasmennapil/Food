var rowBody = document.getElementById("rowBody");
var btns = document.querySelectorAll(".nav-link");
var loader=document.getElementById('loader')
async function getFood(mealName) {
  var data = await fetch(
    `https://forkify-api.jonas.io/api/v2/recipes?search=${mealName?mealName:'pizza'}`,
  );
  var meals = await data.json();
 

  display(meals.data.recipes);
  loader.classList.add('d-none')
}
getFood();

function display(arr) {
  var box = "";
  for (var i = 0; i < arr.length; i++) {
    box += `
       <div class="md:col-3">
            <section class="card">
              <img src="${arr[i].image_url}" class="card-img-top" alt="..." />
              <div class="card-body">
                <h4 class="card-title">${arr[i].title}</h4>
               
              </div>
            </section>
          </div>
    `;
  }

  rowBody.innerHTML=box
}


btns.forEach(function (btn) {
  btn.addEventListener('click', function () {
    getFood(btn.innerHTML);
    
  })
})