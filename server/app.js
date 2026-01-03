import express from "express";
import cors from "cors"
import fetchUserFromGoggle from "./services/googleAuthService.js";
import users from "./usersDb.json" with { type: "json"}
import session from "./sessionsDb.json" with { type: "json"}
import {writeFile} from "fs/promises"
import cookieParser from "cookie-parser";

const app = express();
const PORT = 4000;

app.use(
    cors({
        origin: "http://localhost:5500",
        credentials: true,
    })
)

app.use(express.json());
app.use(cookieParser());

app.get("/auth/google/callback", async (req, res) => {
  const { code } = req.query;

  // 1. Authenticate with Google
  const { sub, email, name, picture } = await fetchUserFromGoggle(code);

  // 2. Ensure user exists
  let user = users.find(u => u.id === sub);

  if (!user) {
    user = { id: sub, email, name, picture };
    users.push(user);
    await writeFile("usersDb.json", JSON.stringify(users, null, 2));
  }

  // 3. 🔥 DELETE ALL OLD SESSIONS FOR THIS USER
  for (let i = session.length - 1; i >= 0; i--) {
    if (session[i].userId === sub) {
      session.splice(i, 1);
    }
  }

  // 4. CREATE ONE NEW SESSION
  const sessionId = crypto.randomUUID();
  session.push({ sessionId, userId: sub });

  await writeFile("sessionsDb.json", JSON.stringify(session, null, 2));

 
res.redirect(`http://localhost:5500/callback.html?sid=${sessionId}`);
  return res.end();
});

app.get("/session-cookie", async (req, res) => {
 const { sid } = req.query;
 console.log(req.query);
  res.cookie("sid", sid, {
    httpOnly: true,
    sameSite: "lax",
    maxAge: 1000 * 60 * 60 * 24,
  });
  res.status(200).end()
})


app.get("/profile", async (req, res) => {
 const {sid} = req.cookies;
    const existingSession = session.find(({sessionId})=> sid === sessionId)
    
    if(!existingSession){
        return res.status(401).json({ msg: "Not authenticated" });
    }
const existingUser = users.find((u) => u.id === existingSession.userId);
if(!existingUser){
    return res.status(404).json({msg: "Not logged in"})
}
    res.json(existingUser)

})

app.post("/logout", async (req, res) => {
     const {sid} = req.cookies;
    const index = session.findIndex(({sessionId})=> sid === sessionId)
    
    if(index !== -1){
    session.splice(index, 1)
    await writeFile("sessionsDb.json", JSON.stringify(session, null, 2))
    res.clearCookie("sid", {httpOnly: true})

    res.status(204).end()
    }
  
})

app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`);
})