const BASE_URL = "http://localhost:4000"
const sid = new URLSearchParams(location.search).get("sid")


if(sid){
  const response = await fetch(`${BASE_URL}/session-cookie?sid=${sid}`, {
    credentials: "include",
  });
  console.log( response);

if(response.status === 200){
  window.opener.postMessage({ message: "success" });
  window.close();
}
}