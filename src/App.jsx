import { useEffect, useState } from 'react'
import './App.css'
import {
  signInWithPopup,
  signOut,
  onAuthStateChanged
} from "firebase/auth"
import {
  collection,
  addDoc,
  onSnapshot,
  query,
  orderBy,
  serverTimestamp
} from "firebase/firestore";

import { db } from "./firebase/firebase";

import { auth, provider } from "./firebase/firebase";
import Chat from './components/Chat'
import Login from './components/Login'
import Message from './components/Message'
import MessageInput from './components/MessageInput'
import Navbar from './components/Navbar'

const API_URL = import.meta.env.VITE_API_URL;

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const overflow = document.getElementById("text-window");



  async function handleLogin() {
  try {
    await signInWithPopup(auth, provider);
  } catch (error) {
    console.error(error);
  }
}
useEffect(() => {
const unsubscribe = onAuthStateChanged(auth, (user) => {
  setCurrentUser(user);
});

return () => unsubscribe();
}, []);

  async function handleLogout() {
  try {
    await signOut(auth);
  } catch (error) {
    console.error(error);
  }
  }
useEffect(() => {
  if (!currentUser) {
    setMessages([]);
    return;
  }

  const q = query(
    collection(db, "messages"),
    orderBy("createdAt", "asc")
  );
  

  const unsubscribe = onSnapshot(
    q,
    (snapshot) => {
      const messages = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setMessages(messages);
    },
    (error) => {
      console.error(error);
    }
  );

  return () => unsubscribe();
}, [currentUser]);


  async function handleSendMessage(text) {

  if (!currentUser) return;

  try {

    const token = await currentUser.getIdToken();

    const response = await fetch(`${API_URL}/messages`, {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },

      body: JSON.stringify({
        text,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error(data.message);
      return;
    }
    const updateOverflow = setInterval(() => {
      console.log(overflow);
      overflow.scrollTo(0, overflow.scrollHeight);
      clearInterval(updateOverflow);
    }, 200);
    


  } catch (error) {
    console.error(error);
    window.alert(error.response.data.message);
  }
}
  

  if (!currentUser) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <>
    <div className="main">
      <div className='chat-container'>
        <Navbar
          currentUser={currentUser}
          onLogout={handleLogout}
        />

        <Chat
          messages={messages}
          currentUser={currentUser}
        />

        <MessageInput
          onSendMessage={handleSendMessage}
        />
    </div>
  </div>
  <div className='footer'>
    <div className='footer-card'>
      <div className='footer-text' onClick={() => test()}>Feito com ❤ por Guilherme Severo.</div>
      <div className='footer-text important'>Ao clicar no botão de entrar com Google, 
        você aceita a utilização do avatar, nome e email da sua conta Google.
      </div>
    </div>
  </div>
  </>
  );
}

export default App
