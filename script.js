const button = document.querySelector("button");
const BASE_URL = "http://localhost:4000"
const client_id = process.env.GOOGLE_CLIENT_ID;; //your client_id
const redirectUrl = "http://localhost:4000/auth/google/callback";
const authUrl = `https://accounts.google.com/o/oauth2/v2/auth?response_type=code&client_id=${client_id}&scope=openid email profile&redirect_uri=${redirectUrl}`;
const loader = document.querySelector(".loading");

button.addEventListener("click", () => {
loader.style.display = "flex"
  window.open(authUrl, "auth", "left=100,top=100,width=400,height=500");
});


window.addEventListener("message", async ({data}) => {
  if(data.message === "success"){ 
    loader.style.display = "none"
    location.href = "/"
  }
})



