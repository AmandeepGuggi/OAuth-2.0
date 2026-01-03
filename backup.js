
const clientId = process.env.GOOGLE_CLIENT_ID;
const clientSecret = process.env.GOOGLE_CLIENT_SECRET;


const code = new URLSearchParams(location.search).get("code")
const redirectUrl = 'http://localhost:5500/'
const authUrl = `https://accounts.google.com/o/oauth2/v2/auth?response_type=code&client_id=${clientId}&scope=openid email profile&redirect_uri=${redirectUrl}`


async function fetchIdToken(){
    const payload = `code=${code}&client_id=${clientId}&client_secret=${clientSecret}&redirect_uri=${redirectUrl}&grant_type=authorization_code`;   
    const response = await fetch('https://oauth2.googleapis.com/token',{
    method: 'POST',
    headers: {
        "Content-Type" : "application/x-www-form-urlencoded",
    },
    body: payload,
})

const data = await response.json()
console.log(data)
const userToken = data.id_token.split('.')[1];
const userData = JSON.parse(atob(userToken))
console.log(userData);
}
if(code){
 fetchIdToken()
}
