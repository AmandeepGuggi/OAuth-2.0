const BASE_URL = "http://localhost:4000";

const nameText = document.getElementById("name");
const emailText = document.getElementById("email");
const image = document.getElementById("image");
const logout = document.getElementById("logout");

async function getUser() {
  const response = await fetch(`${BASE_URL}/profile`, {
    credentials: "include",
  });
  if (response.status === 401) {
    location.href = "./login";
  }
  const { name, email, picture } = await response.json();
  nameText.innerText = name;
  emailText.innerText = email;
  image.src = picture;
}

getUser();

logout.addEventListener("click", async ()=>{
 const response = await fetch(`${BASE_URL}/logout`, {
    method: "POST",
    credentials: "include",
  });
  if(response.status === 204){
    location.href = "./login";
  }
})