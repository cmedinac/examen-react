import firebase from 'firebase/compat/app';
import 'firebase/compat/firestore';
import 'firebase/compat/auth';
import 'firebase/compat/storage';

const firebaseConfig = {
  apiKey: "AIzaSyCPZBfreynOdjnfPpF8O8RpnvJ7G331Yyc",
  authDomain: "examen-react-web.firebaseapp.com",
  projectId: "examen-react-web",
  storageBucket: "examen-react-web.firebasestorage.app",
  messagingSenderId: "192710714567",
  appId: "1:192710714567:web:280f996ea19b9619650ae2"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();
const auth = firebase.auth();
const storage = firebase.storage();

export { db, auth, storage };
export default firebase;