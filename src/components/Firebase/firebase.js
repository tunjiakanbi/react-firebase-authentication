import app from 'firebase/compat/app';
import 'firebase/compat/auth';

const config = {
    apiKey: import.meta.env.REACT_APP_API_KEY,
    authDomain: import.meta.env.REACT_APP_AUTH_DOMAIN,
    databaseURL: import.meta.env.REACT_APP_DATABASE_URL,
    projectId: import.meta.env.REACT_APP_PROJECT_ID,
    storageBucket: import.meta.env.REACT_APP_STORAGE_BUCKET,
    messagingSenderId: import.meta.env.REACT_APP_MESSAGING_SENDER_ID,
    appId: import.meta.env.REACT_APP_APP_ID,
    measurementId: import.meta.env.REACT_APP_MEASUREMENT_ID
  };

  class Firebase {
      constructor() {
          app.initializeApp(config);
          this.auth = app.auth;
      }
      //authentication api
      
      doCreateUserWithEmailAndPassword = (email, password) =>
      this.auth.doCreateUserWithEmailAndPassword(email, password);

      doSignInWithEmailAndPassword = (email, password) =>
      this.auth.doSignInWithEmailAndPassword(email, password);

      doSignOut = () => this.auth.doSignOut();

      doPasswordReset = email => this.auth.sendPasswordResetEmail(email);

      doPasswordUpdate = password =>
      this.auth.currentUser.updatePassword(password);
  }

  export default Firebase;