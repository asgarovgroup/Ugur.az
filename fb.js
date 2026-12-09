(function(){
  var B='https://www.gstatic.com/firebasejs/10.12.2/';
  var cfg={apiKey:"AIzaSyC-Fi2gejOC_mqzU9MwtzTmlQ-R7Tx_8Ns",authDomain:"ugurgroup-2f23d.firebaseapp.com",projectId:"ugurgroup-2f23d",storageBucket:"ugurgroup-2f23d.firebasestorage.app",messagingSenderId:"436952195159",appId:"1:436952195159:web:d70da287fb5b54f8054312"};
  var ready=Promise.all([import(B+'firebase-app.js'),import(B+'firebase-auth.js'),import(B+'firebase-firestore.js')]).then(function(m){
    var app=m[0].initializeApp(cfg),A=m[1],F=m[2],auth=A.getAuth(app);
    try{auth.useDeviceLanguage();}catch(e){}
    return {A:A,F:F,auth:auth,db:F.getFirestore(app)};
  });
  function ref(f){return f.F.doc(f.db,'site','kabinet');}
  window.UGFB={
    onAuth:function(cb){ready.then(function(f){f.A.onAuthStateChanged(f.auth,function(u){cb(u?{email:u.email}:null);});}).catch(function(){cb(null);});},
    login:function(e,p){return ready.then(function(f){return f.A.signInWithEmailAndPassword(f.auth,e,p);});},
    logout:function(){return ready.then(function(f){return f.A.signOut(f.auth);});},
    reset:function(e){return ready.then(function(f){return f.A.sendPasswordResetEmail(f.auth,e);});},
    load:function(){return ready.then(function(f){return f.F.getDoc(ref(f));}).then(function(s){return s.exists()?s.data():null;});},
    save:function(d){return ready.then(function(f){d=JSON.parse(JSON.stringify(d));d.updated=Date.now();return f.F.setDoc(ref(f),d,{merge:true});});}
  };
})();
