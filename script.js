

let btn = document.querySelector("button");
let body = document.querySelector("body");
let arr = [ "./img.png", "./img1.png", "./img2.png", "img3.png", "img4.png", "img5.png"
];

btn.addEventListener("click", function () {
  let d = arr[Math.floor(Math.random()*arr.length)]

  let img = document.createElement("img");
  img.setAttribute(
    "src",
   d
  );
  document.body.appendChild(img);

  let x = Math.floor(Math.random() * 100);
  let y = Math.floor(Math.random() * 100);
  let rot = Math.floor(Math.random() * 360);
  let scl = Math.floor(Math.random()*2.3);

  img.style.left = x + "%";
  img.style.top = y + "%";
  img.style.rotate = rot + "deg";
  img.style.scale = scl;
  img.style.height = "300px"
  img.style.width = "300px"
  img.style.objectFit = "cover";
});
