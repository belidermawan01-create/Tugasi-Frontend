import React from "react";
import DaftarGuru from "./component/Content/DaftarGuru"
import Footer from "./component/Footer/Footer";
import Navbar from "./component/Header/Navbar";

function App() {
  return (
    <>
    <div>
      <Navbar />
    </div>
    <DaftarGuru daftar="Daftar Guru Al-kautsar" jurus1={"Bahasa Inggris/arab"} jurus2={"Bahasa Inggris/arab"} jurus3={"Bahasa Inggris/arab" } jurus4={"Bahasa Inggris/arab"} />
    <Footer ftr={'I will be successful in the future'}/>
    
    </>
  )
}

export default App;
